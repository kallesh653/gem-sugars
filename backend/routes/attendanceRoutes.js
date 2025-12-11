import express from 'express';
import {
  markAttendance,
  getTodayAttendance,
  getMyAttendance,
  getAllAttendance,
  getAttendanceByEmployee,
  deleteAttendance
} from '../controllers/attendanceController.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = express.Router();

// Employee routes
router.post('/mark', protect, markAttendance);
router.get('/today', protect, getTodayAttendance);
router.get('/my-history', protect, getMyAttendance);

// Admin routes
router.get('/', protect, adminOnly, getAllAttendance);
router.get('/employee/:employeeId', protect, adminOnly, getAttendanceByEmployee);
router.delete('/:id', protect, adminOnly, deleteAttendance);

export default router;
