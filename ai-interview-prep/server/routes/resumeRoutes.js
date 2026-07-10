import express from 'express';
import multer from 'multer';
import { protect } from '../middleware/auth.js';
import { uploadAndAnalyze, getMyResumes, getResume, deleteResume } from '../controllers/resumeController.js';

const router = express.Router();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
});

router.use(protect);
router.post('/upload', upload.single('file'), uploadAndAnalyze);
router.get('/', getMyResumes);
router.get('/:id', getResume);
router.delete('/:id', deleteResume);

export default router;
