import Attendance from '../models/Attendance.js';
import User from '../models/User.js';
import { getTodayStart, getTodayEnd, getDateOnly } from '../utils/dateUtils.js';

// @desc    Mark attendance
// @route   POST /api/attendance/mark
// @access  Private
export const markAttendance = async (req, res) => {
  try {
    const { location, deviceInfo } = req.body;

    if (!location || !location.lat || !location.long) {
      return res.status(400).json({
        success: false,
        message: 'Location data is required'
      });
    }

    const today = getDateOnly(new Date());

    // Check if attendance already marked today
    const existingAttendance = await Attendance.findOne({
      userId: req.user.id,
      date: today
    });

    if (existingAttendance) {
      return res.status(400).json({
        success: false,
        message: 'Attendance already marked for today'
      });
    }

    // Get current time
    const now = new Date();
    const time = now.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });

    // Create attendance
    const attendance = await Attendance.create({
      userId: req.user.id,
      employeeId: req.user.employeeId,
      date: today,
      time,
      location: {
        lat: location.lat,
        long: location.long,
        accuracy: location.accuracy || null
      },
      status: 'Present',
      deviceInfo: deviceInfo || ''
    });

    res.status(201).json({
      success: true,
      message: 'Attendance marked successfully',
      attendance
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Get today's attendance status
// @route   GET /api/attendance/today
// @access  Private
export const getTodayAttendance = async (req, res) => {
  try {
    const today = getDateOnly(new Date());

    const attendance = await Attendance.findOne({
      userId: req.user.id,
      date: today
    });

    res.json({
      success: true,
      marked: !!attendance,
      attendance
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Get my attendance history
// @route   GET /api/attendance/my-history
// @access  Private
export const getMyAttendance = async (req, res) => {
  try {
    const { month, year, limit = 30 } = req.query;

    let query = { userId: req.user.id };

    if (month && year) {
      const startDate = new Date(year, month - 1, 1);
      const endDate = new Date(year, month, 0);
      query.date = { $gte: startDate, $lte: endDate };
    }

    const attendance = await Attendance.find(query)
      .sort({ date: -1 })
      .limit(parseInt(limit));

    const total = await Attendance.countDocuments(query);

    res.json({
      success: true,
      count: attendance.length,
      total,
      attendance
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Get all attendance (Admin)
// @route   GET /api/attendance
// @access  Private/Admin
export const getAllAttendance = async (req, res) => {
  try {
    const { date, employeeId, month, year, limit = 50, page = 1 } = req.query;

    let query = {};

    if (date) {
      const searchDate = getDateOnly(new Date(date));
      query.date = searchDate;
    }

    if (employeeId) {
      query.employeeId = employeeId;
    }

    if (month && year) {
      const startDate = new Date(year, month - 1, 1);
      const endDate = new Date(year, month, 0);
      query.date = { $gte: startDate, $lte: endDate };
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const attendance = await Attendance.find(query)
      .populate('userId', 'name employeeId department designation')
      .sort({ date: -1, time: -1 })
      .limit(parseInt(limit))
      .skip(skip);

    const total = await Attendance.countDocuments(query);

    res.json({
      success: true,
      count: attendance.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / parseInt(limit)),
      attendance
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Get attendance by employee (Admin)
// @route   GET /api/attendance/employee/:employeeId
// @access  Private/Admin
export const getAttendanceByEmployee = async (req, res) => {
  try {
    const { month, year } = req.query;
    const { employeeId } = req.params;

    const user = await User.findOne({ employeeId });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found'
      });
    }

    let query = { userId: user._id };

    if (month && year) {
      const startDate = new Date(year, month - 1, 1);
      const endDate = new Date(year, month, 0);
      query.date = { $gte: startDate, $lte: endDate };
    }

    const attendance = await Attendance.find(query).sort({ date: -1 });

    res.json({
      success: true,
      employee: {
        id: user._id,
        employeeId: user.employeeId,
        name: user.name,
        department: user.department
      },
      count: attendance.length,
      attendance
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Delete attendance (Admin)
// @route   DELETE /api/attendance/:id
// @access  Private/Admin
export const deleteAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.findById(req.params.id);

    if (!attendance) {
      return res.status(404).json({
        success: false,
        message: 'Attendance record not found'
      });
    }

    await attendance.deleteOne();

    res.json({
      success: true,
      message: 'Attendance deleted successfully'
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};
