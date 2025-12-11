import { useState, useEffect } from 'react';
import { FiDownload, FiFileText } from 'react-icons/fi';
import Layout from '../../components/Layout';
import api from '../../utils/api';
import toast from 'react-hot-toast';
import { exportAttendanceToExcel } from '../../utils/excelExport';

const Reports = () => {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState({
    month: new Date().getMonth() + 1,
    year: new Date().getFullYear(),
  });

  useEffect(() => {
    fetchReport();
  }, []);

  const fetchReport = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/dashboard/monthly-report', {
        params: filter,
      });
      setReport(data);
    } catch (error) {
      toast.error('Failed to load report');
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateReport = () => {
    fetchReport();
  };

  const handleExportToExcel = () => {
    if (!report || !report.report || report.report.length === 0) {
      toast.error('No data to export');
      return;
    }
    try {
      exportAttendanceToExcel(report.report, filter.month, filter.year);
      toast.success('Report exported successfully!');
    } catch (error) {
      toast.error('Failed to export report');
    }
  };

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const years = Array.from({ length: 5 }, (_, i) => new Date().getFullYear() - i);

  return (
    <Layout title="Reports">
      {/* Report Generator */}
      <div className="card mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 bg-primary-50 rounded-lg">
            <FiFileText className="w-6 h-6 text-primary-600" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900">Monthly Attendance Report</h3>
            <p className="text-sm text-gray-600">Generate comprehensive attendance reports</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Month
            </label>
            <select
              value={filter.month}
              onChange={(e) => setFilter({ ...filter, month: parseInt(e.target.value) })}
              className="input-field"
            >
              {months.map((month, index) => (
                <option key={month} value={index + 1}>
                  {month}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Year
            </label>
            <select
              value={filter.year}
              onChange={(e) => setFilter({ ...filter, year: parseInt(e.target.value) })}
              className="input-field"
            >
              {years.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-end">
            <button
              onClick={handleGenerateReport}
              disabled={loading}
              className="btn-primary w-full"
            >
              {loading ? 'Generating...' : 'Generate Report'}
            </button>
          </div>
        </div>
      </div>

      {/* Report Results */}
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      ) : report ? (
        <>
          {/* Summary */}
          <div className="card mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900">
                Report Summary - {months[filter.month - 1]} {filter.year}
              </h3>
              <button
                onClick={handleExportToExcel}
                className="btn-success flex items-center gap-2"
              >
                <FiDownload className="w-5 h-5" />
                <span>Export to Excel</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-700 mb-1">Total Employees</p>
                <p className="text-2xl font-bold text-blue-900">{report.report?.length || 0}</p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <p className="text-sm text-green-700 mb-1">Avg. Present Days</p>
                <p className="text-2xl font-bold text-green-900">
                  {report.report?.length > 0
                    ? Math.round(
                        report.report.reduce((sum, emp) => sum + emp.present, 0) /
                          report.report.length
                      )
                    : 0}
                </p>
              </div>
              <div className="p-4 bg-red-50 rounded-lg">
                <p className="text-sm text-red-700 mb-1">Avg. Absent Days</p>
                <p className="text-2xl font-bold text-red-900">
                  {report.report?.length > 0
                    ? Math.round(
                        report.report.reduce((sum, emp) => sum + emp.absent, 0) /
                          report.report.length
                      )
                    : 0}
                </p>
              </div>
              <div className="p-4 bg-yellow-50 rounded-lg">
                <p className="text-sm text-yellow-700 mb-1">Avg. On Leave</p>
                <p className="text-2xl font-bold text-yellow-900">
                  {report.report?.length > 0
                    ? Math.round(
                        report.report.reduce((sum, emp) => sum + emp.onLeave, 0) /
                          report.report.length
                      )
                    : 0}
                </p>
              </div>
            </div>
          </div>

          {/* Detailed Report Table */}
          <div className="card overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Employee
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Department
                  </th>
                  <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">
                    Present
                  </th>
                  <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">
                    Absent
                  </th>
                  <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">
                    On Leave
                  </th>
                  <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">
                    Attendance %
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {report.report?.map((employee) => {
                  const attendancePercentage = Math.round(
                    (employee.present / employee.total) * 100
                  );

                  return (
                    <tr key={employee.employeeId} className="hover:bg-gray-50">
                      <td className="px-4 py-3">
                        <div>
                          <p className="font-medium text-gray-900">{employee.name}</p>
                          <p className="text-sm text-gray-500">{employee.employeeId}</p>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-600">
                        {employee.department || 'N/A'}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className="inline-flex items-center justify-center w-12 h-12 bg-green-100 text-green-800 rounded-lg font-semibold">
                          {employee.present}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className="inline-flex items-center justify-center w-12 h-12 bg-red-100 text-red-800 rounded-lg font-semibold">
                          {employee.absent}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className="inline-flex items-center justify-center w-12 h-12 bg-yellow-100 text-yellow-800 rounded-lg font-semibold">
                          {employee.onLeave}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <div className="flex flex-col items-center gap-1">
                          <div className="w-full bg-gray-200 rounded-full h-2 max-w-[100px]">
                            <div
                              className={`h-2 rounded-full ${
                                attendancePercentage >= 80
                                  ? 'bg-green-500'
                                  : attendancePercentage >= 60
                                  ? 'bg-yellow-500'
                                  : 'bg-red-500'
                              }`}
                              style={{ width: `${attendancePercentage}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-medium text-gray-700">
                            {attendancePercentage}%
                          </span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <div className="card text-center py-12">
          <FiFileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No Report Generated</h3>
          <p className="text-gray-600">Select a month and year, then click Generate Report</p>
        </div>
      )}
    </Layout>
  );
};

export default Reports;
