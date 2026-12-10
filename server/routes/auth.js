import bcrypt from "bcryptjs";
import express from "express";
import { requireAuth, signToken } from "../middleware/auth.js";
import Attempt from "../models/Attempt.js";
import CompetitionConfig from "../models/CompetitionConfig.js";
import User from "../models/User.js";

const router = express.Router();

function serializeUser(user) {
  return {
    id: user._id,
    fullName: user.fullName,
    email: user.email,
    phone: user.phone,
    college: user.college,
    department: user.department,
    year: user.year,
    role: user.role,
    round2Qualified: user.round2Qualified,
    createdAt: user.createdAt,
  };
}

// POST /api/auth/register — Individual student registration
router.post("/register", async (req, res) => {
  try {
    const { fullName, email, phone, college, department, year, password } =
      req.body || {};

    if (
      !fullName?.trim() ||
      !email?.trim() ||
      !phone?.trim() ||
      !college?.trim() ||
      !department?.trim() ||
      !year?.trim() ||
      !password ||
      password.length < 8
    ) {
      return res
        .status(400)
        .json({ error: "All fields are required (password min 8 chars)." });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existing = await User.findOne({ email: normalizedEmail });
    if (existing) {
      return res
        .status(409)
        .json({ error: "An account with this email already exists." });
    }

    // Enforce backend participant limit (default 150)
    const config = await CompetitionConfig.findOne({ key: "singleton" });
    const maxParticipants = config?.maxParticipants || 150;
    const currentCount = await User.countDocuments({ role: "student" });
    if (currentCount >= maxParticipants) {
      return res.status(403).json({
        error: `Registration closed: maximum limit of ${maxParticipants} participants has been reached.`,
      });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({
      fullName: fullName.trim(),
      email: normalizedEmail,
      phone: phone.trim(),
      college: college.trim(),
      department: department.trim(),
      year: year.trim(),
      passwordHash,
      role: "student",
      round2Qualified: false,
    });

    const token = signToken(user);
    return res.status(201).json({ token, user: serializeUser(user) });
  } catch (err) {
    console.error("Register error:", err);
    return res.status(500).json({ error: "Registration failed." });
  }
});

// POST /api/auth/login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email?.trim() || !password) {
      return res
        .status(400)
        .json({ error: "Email and password are required." });
    }

    const user = await User.findOne({ email: email.trim().toLowerCase() });
    if (!user) {
      return res.status(401).json({ error: "Invalid email or password." });
    }

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      return res.status(401).json({ error: "Invalid email or password." });
    }

    const token = signToken(user);
    return res.json({ token, user: serializeUser(user) });
  } catch (err) {
    console.error("Login error:", err);
    return res.status(500).json({ error: "Login failed." });
  }
});

// GET /api/auth/me — Current user + attempts + competition config
router.get("/me", requireAuth, async (req, res) => {
  try {
    const [attempts, config] = await Promise.all([
      Attempt.find({ user: req.user._id }).select("-answers").sort({ round: 1 }),
      CompetitionConfig.findOne({ key: "singleton" }),
    ]);

    return res.json({
      user: serializeUser(req.user),
      attempts,
      config,
    });
  } catch (err) {
    console.error("Me error:", err);
    return res.status(500).json({ error: "Failed to load profile." });
  }
});

export default router;
