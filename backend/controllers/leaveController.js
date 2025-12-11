import Leave from '../models/Leave.js';
import User from '../models/User.js';
import { calculateDaysBetween, getDateOnly } from '../utils/dateUtils.js';

// @desc    Apply for leave
// @route   POST /api/leaves
// @access  Private
export const applyLeave = async (req, res) => {
  try {
    const { type, startDate, endDate, reason } = req.body;

    if (!type || !startDate || !endDate || !reason) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }

    const start = getDateOnly(new Date(startDate));
    const end = getDateOnly(new Date(endDate));
    const today = getDateOnly(new Date());

    // Validate dates
    if (start < today) {
      return res.status(400).json({
        success: false,
        message: 'Cannot apply for past dates'
      });
    }

    if (end < start) {
      return res.status(400).json({
        success: false,
        message: 'End date must be after start date'
      });
    }

    // Calculate number of days
    const numberOfDays = calculateDaysBetween(start, end);

    // Get user's leave balance
    const user = await User.findById(req.user.id);
    const leaveType = type.toLowerCase();
    const availableLeaves = user.leaveBalance[leaveType];

    if (numberOfDays > availableLeaves) {
      return res.status(400).json({
        success: false,
        message: `Insufficient ${type} balance. You have ${availableLeaves} days available.`
      });
    }

    // Check for overlapping leave applications
    const overlappingLeave = await Leave.findOne({
      userId: req.user.id,
      status: { $in: ['Pending', 'Approved'] },
      $or: [
        { startDate: { $lte: end }, endDate: { $gte: start } }
      ]
    });

    if (overlappingLeave) {
      return res.status(400).json({
        success: false,
        message: 'You already have a leave application for overlapping dates'
      });
    }

    // Create leave application
    const leave = await Leave.create({
      userId: req.user.id,
      employeeId: req.user.employeeId,
      type,
      startDate: start,
      endDate: end,
      reason,
      status: 'Pending'
    });

    res.status(201).json({
      success: true,
      message: 'Leave application submitted successfully',
      leave
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Get my leave applications
// @route   GET /api/leaves/my-leaves
// @access  Private
export const getMyLeaves = async (req, res) => {
  try {
    const { status } = req.query;

    let query = { userId: req.user.id };

    if (status) {
      query.status = status;
    }

    const leaves = await Leave.find(query)
      .populate('approvedBy', 'name')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: leaves.length,
      leaves
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Cancel leave application
// @route   DELETE /api/leaves/:id
// @access  Private
export const cancelLeave = async (req, res) => {
  try {
    const leave = await Leave.findById(req.params.id);

    if (!leave) {
      return res.status(404).json({
        success: false,
        message: 'Leave application not found'
      });
    }

    // Check if user owns this leave
    if (leave.userId.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized'
      });
    }

    // Can only cancel pending leaves
    if (leave.status !== 'Pending') {
      return res.status(400).json({
        success: false,
        message: 'Can only cancel pending leave applications'
      });
    }

    await leave.deleteOne();

    res.json({
      success: true,
      message: 'Leave application cancelled successfully'
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Get all leave applications (Admin)
// @route   GET /api/leaves
// @access  Private/Admin
export const getAllLeaves = async (req, res) => {
  try {
    const { status, employeeId, type } = req.query;

    let query = {};

    if (status) {
      query.status = status;
    }

    if (employeeId) {
      query.employeeId = employeeId;
    }

    if (type) {
      query.type = type;
    }

    const leaves = await Leave.find(query)
      .populate('userId', 'name employeeId department designation phone')
      .populate('approvedBy', 'name')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: leaves.length,
      leaves
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Approve/Reject leave (Admin)
// @route   PUT /api/leaves/:id/status
// @access  Private/Admin
export const updateLeaveStatus = async (req, res) => {
  try {
    const { status, adminRemarks } = req.body;

    if (!status || !['Approved', 'Rejected'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Valid status is required (Approved or Rejected)'
      });
    }

    const leave = await Leave.findById(req.params.id);

    if (!leave) {
      return res.status(404).json({
        success: false,
        message: 'Leave application not found'
      });
    }

    if (leave.status !== 'Pending') {
      return res.status(400).json({
        success: false,
        message: 'Leave has already been processed'
      });
    }

    // Update leave status
    leave.status = status;
    leave.approvedBy = req.user.id;
    leave.approvedAt = new Date();
    if (adminRemarks) {
      leave.adminRemarks = adminRemarks;
    }

    await leave.save();

    // If approved, deduct from user's leave balance
    if (status === 'Approved') {
      const user = await User.findById(leave.userId);
      const numberOfDays = calculateDaysBetween(leave.startDate, leave.endDate);
      const leaveType = leave.type.toLowerCase();

      user.leaveBalance[leaveType] -= numberOfDays;
      await user.save();
    }

    const updatedLeave = await Leave.findById(req.params.id)
      .populate('userId', 'name employeeId department')
      .populate('approvedBy', 'name');

    res.json({
      success: true,
      message: `Leave ${status.toLowerCase()} successfully`,
      leave: updatedLeave
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Delete leave (Admin)
// @route   DELETE /api/leaves/:id/admin
// @access  Private/Admin
export const deleteLeave = async (req, res) => {
  try {
    const leave = await Leave.findById(req.params.id);

    if (!leave) {
      return res.status(404).json({
        success: false,
        message: 'Leave application not found'
      });
    }

    await leave.deleteOne();

    res.json({
      success: true,
      message: 'Leave deleted successfully'
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};
