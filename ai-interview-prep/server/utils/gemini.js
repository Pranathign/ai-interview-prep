import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// gemini-1.5-flash is on the free tier and fast enough for interactive use
const model = () => genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

/**
 * Send a prompt and get raw text back.
 */
export const askGemini = async (prompt) => {
  const result = await model().generateContent(prompt);
  return result.response.text();
};

/**
 * Send a prompt that MUST return JSON. Strips markdown fences and parses.
 * Throws a clean error if the model returns something unparseable.
 */
export const askGeminiJSON = async (prompt) => {
  const text = await askGemini(prompt);
  const cleaned = text
    .replace(/```json/gi, '')
    .replace(/```/g, '')
    .trim();
  // Grab the outermost JSON object/array in case the model added prose
  const start = Math.min(
    ...['{', '['].map((c) => (cleaned.indexOf(c) === -1 ? Infinity : cleaned.indexOf(c)))
  );
  const end = Math.max(cleaned.lastIndexOf('}'), cleaned.lastIndexOf(']'));
  if (start === Infinity || end === -1) throw new Error('AI returned invalid JSON');
  return JSON.parse(cleaned.slice(start, end + 1));
};
