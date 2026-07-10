import pdfParse from 'pdf-parse';
import Resume from '../models/Resume.js';
import { uploadBuffer, deleteFile } from '../utils/cloudinary.js';
import { askGeminiJSON } from '../utils/gemini.js';

// POST /api/resumes/upload  (multipart: file, targetRole)
export const uploadAndAnalyze = async (req, res, next) => {
  try {
    if (!req.file) {
      res.status(400);
      throw new Error('Please attach a PDF resume');
    }
    if (req.file.mimetype !== 'application/pdf') {
      res.status(400);
      throw new Error('Only PDF files are supported');
    }
    const targetRole = req.body.targetRole || 'Software Engineer';

    // 1. Extract text locally
    const parsed = await pdfParse(req.file.buffer);
    const resumeText = (parsed.text || '').trim().slice(0, 15000);
    if (resumeText.length < 100) {
      res.status(400);
      throw new Error('Could not read enough text from this PDF. Is it a scanned image?');
    }

    // 2. Store the file on Cloudinary
    const uploaded = await uploadBuffer(req.file.buffer);

    // 3. Analyze with Gemini
    const prompt = `You are an ATS (Applicant Tracking System) and senior technical recruiter.
Analyze the resume below for the target role: "${targetRole}".

Respond with ONLY a JSON object, no markdown, in exactly this shape:
{
  "atsScore": <integer 0-100, how well this resume would pass an ATS for the role>,
  "summary": "<2-3 sentence professional summary of the candidate>",
  "strengths": ["<string>", ...max 5],
  "weaknesses": ["<string>", ...max 5],
  "suggestions": ["<specific actionable improvement>", ...max 6],
  "matchedKeywords": ["<role-relevant keyword found in resume>", ...max 10],
  "missingKeywords": ["<important keyword for the role that is missing>", ...max 10]
}

RESUME TEXT:
${resumeText}`;

    const analysis = await askGeminiJSON(prompt);

    const resume = await Resume.create({
      user: req.user._id,
      fileName: req.file.originalname,
      fileUrl: uploaded.secure_url,
      cloudinaryId: uploaded.public_id,
      targetRole,
      atsScore: analysis.atsScore,
      summary: analysis.summary,
      strengths: analysis.strengths || [],
      weaknesses: analysis.weaknesses || [],
      suggestions: analysis.suggestions || [],
      matchedKeywords: analysis.matchedKeywords || [],
      missingKeywords: analysis.missingKeywords || [],
    });

    res.status(201).json({ resume });
  } catch (err) {
    next(err);
  }
};

// GET /api/resumes
export const getMyResumes = async (req, res, next) => {
  try {
    const resumes = await Resume.find({ user: req.user._id }).sort('-createdAt');
    res.json({ resumes });
  } catch (err) {
    next(err);
  }
};

// GET /api/resumes/:id
export const getResume = async (req, res, next) => {
  try {
    const resume = await Resume.findOne({ _id: req.params.id, user: req.user._id });
    if (!resume) {
      res.status(404);
      throw new Error('Resume not found');
    }
    res.json({ resume });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/resumes/:id
export const deleteResume = async (req, res, next) => {
  try {
    const resume = await Resume.findOne({ _id: req.params.id, user: req.user._id });
    if (!resume) {
      res.status(404);
      throw new Error('Resume not found');
    }
    await deleteFile(resume.cloudinaryId).catch(() => {});
    await resume.deleteOne();
    res.json({ message: 'Resume deleted' });
  } catch (err) {
    next(err);
  }
};
