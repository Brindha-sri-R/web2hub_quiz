import mongoose from "mongoose";

const attemptSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    round: { type: Number, enum: [1, 2], required: true },
    answers: [
      {
        questionId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Question",
          required: true,
        },
        selectedIndex: { type: Number, default: null },
        isCorrect: { type: Boolean, required: true },
      },
    ],
    score: { type: Number, required: true },
    totalQuestions: { type: Number, required: true },
    accuracy: { type: Number, required: true },
    completionTimeSeconds: { type: Number, required: true, default: 0 },
    submittedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

// Enforce individual participation: one attempt per student per round
attemptSchema.index({ user: 1, round: 1 }, { unique: true });

export default mongoose.model("Attempt", attemptSchema);
