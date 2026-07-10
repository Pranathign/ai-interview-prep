import mongoose from 'mongoose';

const qaSchema = new mongoose.Schema(
  {
    question: { type: String, required: true },
    answer: { type: String, default: '' },
    feedback: { type: String, default: '' },
    score: { type: Number, min: 0, max: 10, default: null },
  },
  { _id: false }
);

const interviewSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: { type: String, enum: ['hr', 'technical'], required: true },
    role: { type: String, required: true },
    level: { type: String, enum: ['fresher', 'junior', 'mid', 'senior'], default: 'fresher' },
    questions: [qaSchema],
    overallScore: { type: Number, min: 0, max: 100, default: null },
    overallFeedback: { type: String, default: '' },
    improvementAreas: [String],
    status: { type: String, enum: ['in-progress', 'completed'], default: 'in-progress' },
  },
  { timestamps: true }
);

export default mongoose.model('Interview', interviewSchema);
