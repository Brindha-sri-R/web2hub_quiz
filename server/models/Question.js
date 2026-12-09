import mongoose from "mongoose";

const questionSchema = new mongoose.Schema(
  {
    round: { type: Number, enum: [1, 2], required: true, default: 1 },
    category: { type: String, required: true, trim: true },
    question: { type: String, required: true, trim: true },
    options: {
      type: [String],
      validate: {
        validator: (arr) => Array.isArray(arr) && arr.length === 4,
        message: "Each question must have exactly 4 options.",
      },
      required: true,
    },
    correctIndex: { type: Number, min: 0, max: 3, required: true },
    marks: { type: Number, default: 1 },
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model("Question", questionSchema);
