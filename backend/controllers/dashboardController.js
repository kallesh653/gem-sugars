import Attendance from '../models/Attendance.js';
import Leave from '../models/Leave.js';
import User from '../models/User.js';
import { getTodayStart, getTodayEnd } from '../utils/dateUtils.js';

// @desc    Get employee dashboard stats
// @route   GET /api/dashboard/employee
// @access  Private
export const getEmployeeDashboard = async (req, res) => {
  try {
    const userId = req.user.id;

    // Today's attendance
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const todayAttendance = await Attendance.findOne({
      userId,
      date: today
    });

    // Monthly attendance count
    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    const endOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);

    const monthlyAttendance = await Attendance.countDocuments({
      userId,
      date: { $gte: startOfMonth, $lte: endOfMonth }
    });

    // Pending leaves
    const pendingLeaves = await Leave.countDocuments({
      userId,
      status: 'Pending'
    });

    // Recent leaves
    const recentLeaves = await Leave.find({ userId })
      .sort({ createdAt: -1 })
      .limit(5)
      .populate('approvedBy', 'name');

    // Leave balance
    const user = await User.findById(userId);

    res.json({
      success: true,
      data: {
        todayAttendance: {
          marked: !!todayAttendance,
          time: todayAttendance?.time || null
        },
        monthlyAttendance,
        leaveBalance: user.leaveBalance,
        pendingLeaves,
        recentLeaves
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Get admin dashboard stats
// @route   GET /api/dashboard/admin
// @access  Private/Admin
export const getAdminDashboard = async (req, res) => {
  try {
    // Total employees
    const totalEmployees = await User.countDocuments({ role: 'employee', status: 'active' });

    // Today's attendance
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const presentToday = await Attendance.countDocuments({
      date: today
    });

    const absentToday = totalEmployees - presentToday;

    // Pending leave requests
    const pendingLeaves = await Leave.countDocuments({
      status: 'Pending'
    });

    // Monthly attendance stats
    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    const endOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);

    const monthlyAttendance = await Attendance.countDocuments({
      date: { $gte: startOfMonth, $lte: endOfMonth }
    });

    // Recent leave requests
    const recentLeaves = await Leave.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .populate('userId', 'name employeeId department');

    // Today's attendance list
    const todayAttendanceList = await Attendance.find({ date: today })
      .populate('userId', 'name employeeId department designation')
      .sort({ createdAt: -1 })
      .limit(10);

    // Department-wise employee count
    const departmentStats = await User.aggregate([
      { $match: { role: 'employee', status: 'active' } },
      { $group: { _id: '$department', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    // Monthly attendance trend (last 7 days)
    const last7Days = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      date.setHours(0, 0, 0, 0);

      const count = await Attendance.countDocuments({ date });

      last7Days.push({
        date: date.toISOString().split('T')[0],
        count
      });
    }

    res.json({
      success: true,
      data: {
        totalEmployees,
        presentToday,
        absentToday,
        pendingLeaves,
        monthlyAttendance,
        recentLeaves,
        todayAttendanceList,
        departmentStats,
        attendanceTrend: last7Days
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Get monthly report
// @route   GET /api/dashboard/monthly-report
// @access  Private/Admin
export const getMonthlyReport = async (req, res) => {
  try {
    const { month, year } = req.query;

    const targetMonth = month ? parseInt(month) - 1 : new Date().getMonth();
    const targetYear = year ? parseInt(year) : new Date().getFullYear();

    const startOfMonth = new Date(targetYear, targetMonth, 1);
    const endOfMonth = new Date(targetYear, targetMonth + 1, 0);

    // Get all employees
    const employees = await User.find({ role: 'employee', status: 'active' });

    const report = await Promise.all(
      employees.map(async (employee) => {
        const attendance = await Attendance.countDocuments({
          userId: employee._id,
          date: { $gte: startOfMonth, $lte: endOfMonth }
        });

        const leaves = await Leave.find({
          userId: employee._id,
          status: 'Approved',
          startDate: { $lte: endOfMonth },
          endDate: { $gte: startOfMonth }
        });

        let leaveCount = 0;
        leaves.forEach((leave) => {
          const start = leave.startDate < startOfMonth ? startOfMonth : leave.startDate;
          const end = leave.endDate > endOfMonth ? endOfMonth : leave.endDate;
          const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;
          leaveCount += days;
        });

        const workingDays = endOfMonth.getDate();
        const present = attendance;
        const onLeave = leaveCount;
        const absent = workingDays - present - onLeave;

        return {
          employeeId: employee.employeeId,
          name: employee.name,
          department: employee.department,
          present,
          absent: absent > 0 ? absent : 0,
          onLeave,
          total: workingDays
        };
      })
    );

    res.json({
      success: true,
      month: targetMonth + 1,
      year: targetYear,
      report
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};
