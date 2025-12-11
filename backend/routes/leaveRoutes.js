import express from 'express';
import {
  applyLeave,
  getMyLeaves,
  cancelLeave,
  getAllLeaves,
  updateLeaveStatus,
  deleteLeave
} from '../controllers/leaveController.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = express.Router();

// Employee routes
router.post('/', protect, applyLeave);
router.get('/my-leaves', protect, getMyLeaves);
router.delete('/:id', protect, cancelLeave);

// Admin routes
router.get('/', protect, adminOnly, getAllLeaves);
router.put('/:id/status', protect, adminOnly, updateLeaveStatus);
router.delete('/:id/admin', protect, adminOnly, deleteLeave);

export default router;
