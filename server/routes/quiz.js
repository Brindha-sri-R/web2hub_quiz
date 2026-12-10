import express from "express";
import { requireAuth } from "../middleware/auth.js";
import Attempt from "../models/Attempt.js";
import CompetitionConfig from "../models/CompetitionConfig.js";
import Question from "../models/Question.js";
import User from "../models/User.js";

const router = express.Router();

// GET /api/quiz/config — Public round status & live registration availability
router.get("/config", async (_req, res) => {
  try {
    const [config, registeredCount] = await Promise.all([
      CompetitionConfig.findOne({ key: "singleton" }),
      User.countDocuments({ role: "student" }),
    ]);
    const maxParticipants = config?.maxParticipants || 150;
    const seatsRemaining = Math.max(0, maxParticipants - registeredCount);
    return res.json({
      config,
      registrationStats: {
        registeredCount,
        maxParticipants,
        seatsRemaining,
        registrationOpen: seatsRemaining > 0,
      },
    });
  } catch {
    return res.status(500).json({ error: "Failed to load competition config." });
  }
});

// GET /api/quiz/questions?round=1|2 — Protected; hides correctIndex
router.get("/questions", requireAuth, async (req, res) => {
  try {
    const round = Number(req.query.round) === 2 ? 2 : 1;
    const config = await CompetitionConfig.findOne({ key: "singleton" });

    if (round === 1 && config?.round1Status !== "Live") {
      return res
        .status(403)
        .json({ error: "Round 1 (Preliminary) is not currently live." });
    }
    if (round === 2) {
      if (config?.round2Status !== "Live") {
        return res
          .status(403)
          .json({ error: "Round 2 (Final) is not currently live." });
      }
      if (!req.user.round2Qualified) {
        return res.status(403).json({
          error: "Only Round 1 qualified students can participate in Round 2.",
        });
      }
    }

    const existingAttempt = await Attempt.findOne({
      user: req.user._id,
      round,
    });
    if (existingAttempt) {
      return res
        .status(409)
        .json({ error: `You have already completed Round ${round}.` });
    }

    const questions = await Question.find({ round, published: true })
      .select("-correctIndex")
      .sort({ createdAt: 1 });

    return res.json({ round, questions });
  } catch (err) {
    console.error("Fetch questions error:", err);
    return res.status(500).json({ error: "Failed to load quiz questions." });
  }
});

// POST /api/quiz/submit — Server-side grading & MongoDB persistence
router.post("/submit", requireAuth, async (req, res) => {
  try {
    const round = Number(req.body?.round) === 2 ? 2 : 1;
    const submittedAnswers = req.body?.answers || {}; // { [questionId]: selectedIndex }
    const completionTimeSeconds = Math.max(
      1,
      Number(req.body?.completionTimeSeconds) || 60
    );

    const existingAttempt = await Attempt.findOne({
      user: req.user._id,
      round,
    });
    if (existingAttempt) {
      return res
        .status(409)
        .json({ error: `Round ${round} has already been submitted.` });
    }

    if (round === 2 && !req.user.round2Qualified) {
      return res
        .status(403)
        .json({ error: "You are not qualified for Round 2." });
    }

    const questions = await Question.find({ round, published: true });
    if (questions.length === 0) {
      return res
        .status(400)
        .json({ error: "No questions available for this round." });
    }

    let score = 0;
    let totalMarks = 0;
    const gradedAnswers = questions.map((q) => {
      const selected =
        submittedAnswers[q._id.toString()] !== undefined
          ? Number(submittedAnswers[q._id.toString()])
          : null;
      const isCorrect = selected === q.correctIndex;
      totalMarks += q.marks || 1;
      if (isCorrect) score += q.marks || 1;

      return {
        questionId: q._id,
        selectedIndex: selected,
        isCorrect,
      };
    });

    const accuracy =
      totalMarks > 0 ? Math.round((score / totalMarks) * 1000) / 10 : 0;

    const attempt = await Attempt.create({
      user: req.user._id,
      round,
      answers: gradedAnswers,
      score,
      totalQuestions: totalMarks,
      accuracy,
      completionTimeSeconds,
    });

    // Evaluate Round 1 qualification against admin-configured cutoff
    let qualifiedForRound2 = req.user.round2Qualified;
    if (round === 1) {
      const config = await CompetitionConfig.findOne({ key: "singleton" });
      if (config) {
        if (config.cutoffMode === "min_percentage") {
          qualifiedForRound2 = accuracy >= config.cutoffValue;
        } else if (config.cutoffMode === "min_score") {
          qualifiedForRound2 = score >= config.cutoffValue;
        }
        await User.findByIdAndUpdate(req.user._id, {
          round2Qualified: qualifiedForRound2,
        });
      }
    }

    return res.status(201).json({
      attempt: {
        id: attempt._id,
        round: attempt.round,
        score: attempt.score,
        totalQuestions: attempt.totalQuestions,
        accuracy: attempt.accuracy,
        completionTimeSeconds: attempt.completionTimeSeconds,
        submittedAt: attempt.submittedAt,
      },
      round2Qualified: qualifiedForRound2,
    });
  } catch (err) {
    console.error("Submit quiz error:", err);
    return res.status(500).json({ error: "Failed to submit quiz." });
  }
});

export default router;
