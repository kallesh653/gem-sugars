import express from 'express';
import {
  getEmployees,
  getEmployee,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  generateEmployeeId,
  resetPassword
} from '../controllers/employeeController.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = express.Router();

// All routes require authentication and admin role
router.use(protect, adminOnly);

router.route('/')
  .get(getEmployees)
  .post(createEmployee);

router.get('/generate-id', generateEmployeeId);

router.route('/:id')
  .get(getEmployee)
  .put(updateEmployee)
  .delete(deleteEmployee);

router.put('/:id/reset-password', resetPassword);

export default router;
