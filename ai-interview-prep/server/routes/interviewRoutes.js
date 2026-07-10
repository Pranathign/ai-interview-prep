import express from 'express';
import { protect } from '../middleware/auth.js';
import {
  startInterview,
  submitAnswer,
  finishInterview,
  getMyInterviews,
  getInterview,
  getProgress,
} from '../controllers/interviewController.js';

const router = express.Router();
router.use(protect);

router.post('/start', startInterview);
router.get('/', getMyInterviews);
router.get('/progress', getProgress);
router.get('/:id', getInterview);
router.put('/:id/answer', submitAnswer);
router.post('/:id/finish', finishInterview);

export default router;
