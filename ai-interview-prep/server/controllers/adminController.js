import User from '../models/User.js';
import Interview from '../models/Interview.js';
import Resume from '../models/Resume.js';

// GET /api/admin/stats
export const getStats = async (req, res, next) => {
  try {
    const [users, interviews, resumes, completed] = await Promise.all([
      User.countDocuments(),
      Interview.countDocuments(),
      Resume.countDocuments(),
      Interview.countDocuments({ status: 'completed' }),
    ]);
    const recentUsers = await User.find().sort('-createdAt').limit(5).select('name email createdAt');
    res.json({ users, interviews, resumes, completedInterviews: completed, recentUsers });
  } catch (err) {
    next(err);
  }
};

// GET /api/admin/users
export const getUsers = async (req, res, next) => {
  try {
    const users = await User.find().sort('-createdAt').select('name email role createdAt');
    res.json({ users });
  } catch (err) {
    next(err);
  }
};

// PUT /api/admin/users/:id/role   { role: 'user' | 'admin' }
export const updateUserRole = async (req, res, next) => {
  try {
    const { role } = req.body;
    if (!['user', 'admin'].includes(role)) {
      res.status(400);
      throw new Error('Invalid role');
    }
    if (req.params.id === String(req.user._id)) {
      res.status(400);
      throw new Error('You cannot change your own role');
    }
    const user = await User.findByIdAndUpdate(req.params.id, { role }, { new: true }).select(
      'name email role'
    );
    if (!user) {
      res.status(404);
      throw new Error('User not found');
    }
    res.json({ user });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/admin/users/:id
export const deleteUser = async (req, res, next) => {
  try {
    if (req.params.id === String(req.user._id)) {
      res.status(400);
      throw new Error('You cannot delete your own account');
    }
    const user = await User.findById(req.params.id);
    if (!user) {
      res.status(404);
      throw new Error('User not found');
    }
    await Promise.all([
      Interview.deleteMany({ user: user._id }),
      Resume.deleteMany({ user: user._id }),
      user.deleteOne(),
    ]);
    res.json({ message: 'User and their data deleted' });
  } catch (err) {
    next(err);
  }
};
