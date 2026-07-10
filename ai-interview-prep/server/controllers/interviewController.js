import Interview from '../models/Interview.js';
import { askGeminiJSON } from '../utils/gemini.js';

const QUESTION_COUNT = 5;

// POST /api/interviews/start  { type, role, level }
export const startInterview = async (req, res, next) => {
  try {
    const { type, role, level } = req.body;
    if (!['hr', 'technical'].includes(type)) {
      res.status(400);
      throw new Error('type must be "hr" or "technical"');
    }
    if (!role) {
      res.status(400);
      throw new Error('role is required');
    }

    const style =
      type === 'hr'
        ? 'behavioral / HR questions (motivation, teamwork, conflict, strengths, career goals). No coding questions.'
        : 'technical questions relevant to the role (concepts, problem solving, tools, best practices). No behavioral questions.';

    const prompt = `You are a professional interviewer at a top tech company.
Generate exactly ${QUESTION_COUNT} ${style}
Candidate role: "${role}". Experience level: "${level || 'fresher'}".
Questions must be answerable in text (no whiteboard coding), varied in difficulty, and specific to the role.

Respond with ONLY a JSON array of ${QUESTION_COUNT} strings:
["question 1", "question 2", ...]`;

    const questions = await askGeminiJSON(prompt);
    if (!Array.isArray(questions) || questions.length === 0) {
      throw new Error('AI failed to generate questions, please try again');
    }

    const interview = await Interview.create({
      user: req.user._id,
      type,
      role,
      level: level || 'fresher',
      questions: questions.slice(0, QUESTION_COUNT).map((q) => ({ question: String(q) })),
    });

    res.status(201).json({ interview });
  } catch (err) {
    next(err);
  }
};

// PUT /api/interviews/:id/answer  { index, answer }
export const submitAnswer = async (req, res, next) => {
  try {
    const { index, answer } = req.body;
    const interview = await Interview.findOne({ _id: req.params.id, user: req.user._id });
    if (!interview) {
      res.status(404);
      throw new Error('Interview not found');
    }
    if (interview.status === 'completed') {
      res.status(400);
      throw new Error('Interview already completed');
    }
    if (index === undefined || index < 0 || index >= interview.questions.length) {
      res.status(400);
      throw new Error('Invalid question index');
    }
    interview.questions[index].answer = String(answer || '').slice(0, 5000);
    await interview.save();
    res.json({ message: 'Answer saved' });
  } catch (err) {
    next(err);
  }
};

// POST /api/interviews/:id/finish  -> AI evaluates everything
export const finishInterview = async (req, res, next) => {
  try {
    const interview = await Interview.findOne({ _id: req.params.id, user: req.user._id });
    if (!interview) {
      res.status(404);
      throw new Error('Interview not found');
    }
    if (interview.status === 'completed') return res.json({ interview });

    const qaBlock = interview.questions
      .map((q, i) => `Q${i + 1}: ${q.question}\nA${i + 1}: ${q.answer || '(no answer given)'}`)
      .join('\n\n');

    const prompt = `You are a strict but fair interviewer evaluating a ${interview.type === 'hr' ? 'HR/behavioral' : 'technical'} interview for the role "${interview.role}" (level: ${interview.level}).

Evaluate each answer. Unanswered questions score 0.

Respond with ONLY a JSON object in exactly this shape:
{
  "perQuestion": [
    { "score": <0-10 integer>, "feedback": "<2-3 sentences: what was good, what was missing, how to improve>" }
    // one object per question, in order, exactly ${interview.questions.length} items
  ],
  "overallScore": <0-100 integer>,
  "overallFeedback": "<4-6 sentence overall assessment written directly to the candidate>",
  "improvementAreas": ["<short improvement area>", ...max 5]
}

INTERVIEW TRANSCRIPT:
${qaBlock}`;

    const evaluation = await askGeminiJSON(prompt);

    (evaluation.perQuestion || []).forEach((pq, i) => {
      if (interview.questions[i]) {
        interview.questions[i].score = Math.max(0, Math.min(10, Number(pq.score) || 0));
        interview.questions[i].feedback = pq.feedback || '';
      }
    });
    interview.overallScore = Math.max(0, Math.min(100, Number(evaluation.overallScore) || 0));
    interview.overallFeedback = evaluation.overallFeedback || '';
    interview.improvementAreas = evaluation.improvementAreas || [];
    interview.status = 'completed';
    await interview.save();

    res.json({ interview });
  } catch (err) {
    next(err);
  }
};

// GET /api/interviews  (history)
export const getMyInterviews = async (req, res, next) => {
  try {
    const interviews = await Interview.find({ user: req.user._id })
      .sort('-createdAt')
      .select('type role level overallScore status createdAt');
    res.json({ interviews });
  } catch (err) {
    next(err);
  }
};

// GET /api/interviews/progress  (data for progress dashboard)
export const getProgress = async (req, res, next) => {
  try {
    const completed = await Interview.find({ user: req.user._id, status: 'completed' })
      .sort('createdAt')
      .select('type role overallScore createdAt');

    const scores = completed.map((i) => i.overallScore ?? 0);
    const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
    const best = scores.length ? Math.max(...scores) : 0;

    const byType = { hr: [], technical: [] };
    completed.forEach((i) => byType[i.type].push(i.overallScore ?? 0));
    const avgOf = (arr) => (arr.length ? Math.round(arr.reduce((a, b) => a + b, 0) / arr.length) : 0);

    res.json({
      totalCompleted: completed.length,
      averageScore: avg,
      bestScore: best,
      hrAverage: avgOf(byType.hr),
      technicalAverage: avgOf(byType.technical),
      timeline: completed.map((i) => ({
        date: i.createdAt,
        score: i.overallScore ?? 0,
        type: i.type,
        role: i.role,
      })),
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/interviews/:id  (full detail incl. feedback)
export const getInterview = async (req, res, next) => {
  try {
    const interview = await Interview.findOne({ _id: req.params.id, user: req.user._id });
    if (!interview) {
      res.status(404);
      throw new Error('Interview not found');
    }
    res.json({ interview });
  } catch (err) {
    next(err);
  }
};
