import * as XLSX from 'xlsx';
import { format } from 'date-fns';

/**
 * Export attendance report to Excel
 */
export const exportAttendanceToExcel = (reportData, month, year) => {
  // Create workbook
  const wb = XLSX.utils.book_new();

  // Prepare data for Excel
  const excelData = reportData.map((employee, index) => ({
    'Sr. No': index + 1,
    'Employee ID': employee.employeeId,
    'Employee Name': employee.name,
    'Department': employee.department || 'N/A',
    'Present Days': employee.present,
    'Absent Days': employee.absent,
    'On Leave': employee.onLeave,
    'Total Working Days': employee.total,
    'Attendance %': `${Math.round((employee.present / employee.total) * 100)}%`
  }));

  // Create worksheet
  const ws = XLSX.utils.json_to_sheet(excelData);

  // Set column widths
  const colWidths = [
    { wch: 8 },  // Sr. No
    { wch: 15 }, // Employee ID
    { wch: 25 }, // Name
    { wch: 20 }, // Department
    { wch: 12 }, // Present
    { wch: 12 }, // Absent
    { wch: 12 }, // On Leave
    { wch: 18 }, // Total
    { wch: 15 }  // Percentage
  ];
  ws['!cols'] = colWidths;

  // Add worksheet to workbook
  XLSX.utils.book_append_sheet(wb, ws, 'Attendance Report');

  // Generate filename
  const months = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];
  const filename = `GEM_SUGARS_Attendance_${months[month - 1]}_${year}.xlsx`;

  // Save file
  XLSX.writeFile(wb, filename);
};

/**
 * Export leave report to Excel
 */
export const exportLeavesToExcel = (leaves) => {
  const wb = XLSX.utils.book_new();

  const excelData = leaves.map((leave, index) => ({
    'Sr. No': index + 1,
    'Employee ID': leave.userId?.employeeId || leave.employeeId,
    'Employee Name': leave.userId?.name || 'N/A',
    'Department': leave.userId?.department || 'N/A',
    'Leave Type': leave.type,
    'Start Date': format(new Date(leave.startDate), 'dd/MM/yyyy'),
    'End Date': format(new Date(leave.endDate), 'dd/MM/yyyy'),
    'Reason': leave.reason,
    'Status': leave.status,
    'Applied On': format(new Date(leave.createdAt), 'dd/MM/yyyy HH:mm'),
    'Admin Remarks': leave.adminRemarks || '-'
  }));

  const ws = XLSX.utils.json_to_sheet(excelData);

  ws['!cols'] = [
    { wch: 8 },  { wch: 15 }, { wch: 25 }, { wch: 20 },
    { wch: 12 }, { wch: 12 }, { wch: 12 }, { wch: 30 },
    { wch: 12 }, { wch: 18 }, { wch: 30 }
  ];

  XLSX.utils.book_append_sheet(wb, ws, 'Leave Report');

  const filename = `GEM_SUGARS_Leave_Report_${format(new Date(), 'dd-MM-yyyy')}.xlsx`;
  XLSX.writeFile(wb, filename);
};

/**
 * Export attendance records to Excel
 */
export const exportAttendanceRecordsToExcel = (attendance) => {
  const wb = XLSX.utils.book_new();

  const excelData = attendance.map((record, index) => ({
    'Sr. No': index + 1,
    'Employee ID': record.employeeId,
    'Employee Name': record.userId?.name || 'N/A',
    'Department': record.userId?.department || 'N/A',
    'Date': format(new Date(record.date), 'dd/MM/yyyy'),
    'Time': record.time,
    'Latitude': record.location.lat.toFixed(6),
    'Longitude': record.location.long.toFixed(6),
    'Accuracy (m)': Math.round(record.location.accuracy) || 'N/A',
    'Status': record.status
  }));

  const ws = XLSX.utils.json_to_sheet(excelData);

  ws['!cols'] = [
    { wch: 8 }, { wch: 15 }, { wch: 25 }, { wch: 20 },
    { wch: 12 }, { wch: 12 }, { wch: 15 }, { wch: 15 },
    { wch: 15 }, { wch: 12 }
  ];

  XLSX.utils.book_append_sheet(wb, ws, 'Attendance Records');

  const filename = `GEM_SUGARS_Attendance_Records_${format(new Date(), 'dd-MM-yyyy')}.xlsx`;
  XLSX.writeFile(wb, filename);
};

/**
 * Export employees list to Excel
 */
export const exportEmployeesToExcel = (employees) => {
  const wb = XLSX.utils.book_new();

  const excelData = employees.map((emp, index) => ({
    'Sr. No': index + 1,
    'Employee ID': emp.employeeId,
    'Name': emp.name,
    'Email': emp.email || 'N/A',
    'Phone': emp.phone,
    'Department': emp.department || 'N/A',
    'Designation': emp.designation || 'N/A',
    'Joining Date': format(new Date(emp.joiningDate), 'dd/MM/yyyy'),
    'CL Balance': emp.leaveBalance?.cl || 0,
    'SL Balance': emp.leaveBalance?.sl || 0,
    'GL Balance': emp.leaveBalance?.gl || 0,
    'Status': emp.status
  }));

  const ws = XLSX.utils.json_to_sheet(excelData);

  ws['!cols'] = [
    { wch: 8 }, { wch: 15 }, { wch: 25 }, { wch: 30 },
    { wch: 15 }, { wch: 20 }, { wch: 20 }, { wch: 15 },
    { wch: 12 }, { wch: 12 }, { wch: 12 }, { wch: 12 }
  ];

  XLSX.utils.book_append_sheet(wb, ws, 'Employees');

  const filename = `GEM_SUGARS_Employees_${format(new Date(), 'dd-MM-yyyy')}.xlsx`;
  XLSX.writeFile(wb, filename);
};
