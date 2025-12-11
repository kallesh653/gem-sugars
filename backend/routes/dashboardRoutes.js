import express from 'express';
import {
  getEmployeeDashboard,
  getAdminDashboard,
  getMonthlyReport
} from '../controllers/dashboardController.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = express.Router();

router.get('/employee', protect, getEmployeeDashboard);
router.get('/admin', protect, adminOnly, getAdminDashboard);
router.get('/monthly-report', protect, adminOnly, getMonthlyReport);

export default router;
