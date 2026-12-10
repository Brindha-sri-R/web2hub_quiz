import mongoose from "mongoose";

const competitionConfigSchema = new mongoose.Schema(
  {
    key: { type: String, default: "singleton", unique: true },
    round1Status: {
      type: String,
      enum: ["Upcoming", "Live", "Completed"],
      default: "Live",
    },
    round2Status: {
      type: String,
      enum: ["Upcoming", "Live", "Completed"],
      default: "Upcoming",
    },
    cutoffMode: {
      type: String,
      enum: ["min_percentage", "top_n", "min_score"],
      default: "min_percentage",
    },
    cutoffValue: { type: Number, default: 60 },
    maxParticipants: { type: Number, default: 150 },
    prelimPublished: { type: Boolean, default: true },
    finalPublished: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model("CompetitionConfig", competitionConfigSchema);
