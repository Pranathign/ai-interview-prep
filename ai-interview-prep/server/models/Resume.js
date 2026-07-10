import mongoose from 'mongoose';

const resumeSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    fileName: { type: String, required: true },
    fileUrl: { type: String, required: true },
    cloudinaryId: { type: String, required: true },
    targetRole: { type: String, default: 'Software Engineer' },
    atsScore: { type: Number, min: 0, max: 100 },
    summary: String,
    strengths: [String],
    weaknesses: [String],
    suggestions: [String],
    missingKeywords: [String],
    matchedKeywords: [String],
  },
  { timestamps: true }
);

export default mongoose.model('Resume', resumeSchema);
