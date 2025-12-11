import User from '../models/User.js';

// @desc    Get all employees
// @route   GET /api/employees
// @access  Private/Admin
export const getEmployees = async (req, res) => {
  try {
    const { status, department, search } = req.query;

    let query = { role: 'employee' };

    if (status) {
      query.status = status;
    }

    if (department) {
      query.department = department;
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { employeeId: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } }
      ];
    }

    const employees = await User.find(query).select('-password').sort({ createdAt: -1 });

    res.json({
      success: true,
      count: employees.length,
      employees
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Get single employee
// @route   GET /api/employees/:id
// @access  Private/Admin
export const getEmployee = async (req, res) => {
  try {
    const employee = await User.findById(req.params.id).select('-password');

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found'
      });
    }

    res.json({
      success: true,
      employee
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Create employee
// @route   POST /api/employees
// @access  Private/Admin
export const createEmployee = async (req, res) => {
  try {
    const {
      employeeId,
      name,
      email,
      phone,
      address,
      department,
      designation,
      joiningDate,
      password,
      leaveBalance
    } = req.body;

    // Check if employee ID already exists
    const employeeExists = await User.findOne({ employeeId });

    if (employeeExists) {
      return res.status(400).json({
        success: false,
        message: 'Employee ID already exists'
      });
    }

    // Check if email already exists (if provided)
    if (email) {
      const emailExists = await User.findOne({ email });
      if (emailExists) {
        return res.status(400).json({
          success: false,
          message: 'Email already exists'
        });
      }
    }

    const employee = await User.create({
      employeeId,
      name,
      email,
      phone,
      address,
      department,
      designation,
      joiningDate: joiningDate || Date.now(),
      password: password || 'employee123',
      role: 'employee',
      leaveBalance: leaveBalance || { cl: 12, sl: 12, gl: 10 }
    });

    res.status(201).json({
      success: true,
      message: 'Employee created successfully',
      employee: {
        id: employee._id,
        employeeId: employee.employeeId,
        name: employee.name,
        email: employee.email,
        phone: employee.phone,
        department: employee.department,
        designation: employee.designation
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

// @desc    Update employee
// @route   PUT /api/employees/:id
// @access  Private/Admin
export const updateEmployee = async (req, res) => {
  try {
    const employee = await User.findById(req.params.id);

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found'
      });
    }

    const {
      name,
      email,
      phone,
      address,
      department,
      designation,
      status,
      leaveBalance
    } = req.body;

    if (name) employee.name = name;
    if (email) employee.email = email;
    if (phone) employee.phone = phone;
    if (address) employee.address = address;
    if (department) employee.department = department;
    if (designation) employee.designation = designation;
    if (status) employee.status = status;
    if (leaveBalance) employee.leaveBalance = leaveBalance;

    await employee.save();

    res.json({
      success: true,
      message: 'Employee updated successfully',
      employee
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Delete employee
// @route   DELETE /api/employees/:id
// @access  Private/Admin
export const deleteEmployee = async (req, res) => {
  try {
    const employee = await User.findById(req.params.id);

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found'
      });
    }

    await employee.deleteOne();

    res.json({
      success: true,
      message: 'Employee deleted successfully'
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Generate next employee ID
// @route   GET /api/employees/generate-id
// @access  Private/Admin
export const generateEmployeeId = async (req, res) => {
  try {
    const lastEmployee = await User.findOne({ role: 'employee' })
      .sort({ employeeId: -1 })
      .select('employeeId');

    let nextId = 'EMP001';

    if (lastEmployee && lastEmployee.employeeId) {
      const lastIdNum = parseInt(lastEmployee.employeeId.replace('EMP', ''));
      const nextIdNum = lastIdNum + 1;
      nextId = `EMP${String(nextIdNum).padStart(3, '0')}`;
    }

    res.json({
      success: true,
      employeeId: nextId
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Reset employee password
// @route   PUT /api/employees/:id/reset-password
// @access  Private/Admin
export const resetPassword = async (req, res) => {
  try {
    const { newPassword } = req.body;

    const employee = await User.findById(req.params.id);

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found'
      });
    }

    employee.password = newPassword || 'employee123';
    await employee.save();

    res.json({
      success: true,
      message: 'Password reset successfully'
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};
