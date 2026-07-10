import express from 'express';
import { protect, adminOnly } from '../middleware/auth.js';
import { getStats, getUsers, updateUserRole, deleteUser } from '../controllers/adminController.js';

const router = express.Router();
router.use(protect, adminOnly);

router.get('/stats', getStats);
router.get('/users', getUsers);
router.put('/users/:id/role', updateUserRole);
router.delete('/users/:id', deleteUser);

export default router;
