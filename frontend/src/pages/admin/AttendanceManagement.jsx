import { useState, useEffect } from 'react';
import { FiCalendar, FiMapPin, FiClock, FiDownload } from 'react-icons/fi';
import Layout from '../../components/Layout';
import api from '../../utils/api';
import toast from 'react-hot-toast';
import { format } from 'date-fns';
import { exportAttendanceRecordsToExcel } from '../../utils/excelExport';

const AttendanceManagement = () => {
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState({
    date: new Date().toISOString().split('T')[0],
    employeeId: '',
    month: '',
    year: '',
  });

  useEffect(() => {
    fetchAttendance();
  }, []);

  const fetchAttendance = async () => {
    setLoading(true);
    try {
      const params = {};
      if (filter.date) params.date = filter.date;
      if (filter.employeeId) params.employeeId = filter.employeeId;
      if (filter.month) params.month = filter.month;
      if (filter.year) params.year = filter.year;

      const { data } = await api.get('/attendance', { params });
      setAttendance(data.attendance);
    } catch (error) {
      toast.error('Failed to load attendance');
    } finally {
      setLoading(false);
    }
  };

  const handleFilter = () => {
    fetchAttendance();
  };

  const clearFilters = () => {
    setFilter({
      date: new Date().toISOString().split('T')[0],
      employeeId: '',
      month: '',
      year: '',
    });
    setTimeout(fetchAttendance, 100);
  };

  const handleExportToExcel = () => {
    if (attendance.length === 0) {
      toast.error('No data to export');
      return;
    }
    try {
      exportAttendanceRecordsToExcel(attendance);
      toast.success('Attendance records exported successfully!');
    } catch (error) {
      toast.error('Failed to export records');
    }
  };

  return (
    <Layout title="Attendance Management">
      {/* Filters */}
      <div className="card mb-6">
        <h3 className="font-semibold text-gray-900 mb-4">Filters</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Date
            </label>
            <input
              type="date"
              value={filter.date}
              onChange={(e) => setFilter({ ...filter, date: e.target.value })}
              className="input-field"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Employee ID
            </label>
            <input
              type="text"
              placeholder="Enter Employee ID"
              value={filter.employeeId}
              onChange={(e) => setFilter({ ...filter, employeeId: e.target.value })}
              className="input-field"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Month
            </label>
            <input
              type="number"
              placeholder="1-12"
              value={filter.month}
              onChange={(e) => setFilter({ ...filter, month: e.target.value })}
              min="1"
              max="12"
              className="input-field"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Year
            </label>
            <input
              type="number"
              placeholder="2024"
              value={filter.year}
              onChange={(e) => setFilter({ ...filter, year: e.target.value })}
              className="input-field"
            />
          </div>
        </div>

        <div className="flex gap-3 mt-4">
          <button onClick={handleFilter} className="btn-primary">
            Apply Filters
          </button>
          <button onClick={clearFilters} className="btn-secondary">
            Clear Filters
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="card mb-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600">Total Records</p>
            <p className="text-3xl font-bold text-primary-600">{attendance.length}</p>
          </div>
          <button
            onClick={handleExportToExcel}
            className="btn-success flex items-center gap-2"
          >
            <FiDownload className="w-5 h-5" />
            <span>Export to Excel</span>
          </button>
        </div>
      </div>

      {/* Loading State */}
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      ) : attendance.length === 0 ? (
        <div className="card text-center py-12">
          <FiCalendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No Attendance Records</h3>
          <p className="text-gray-600">No attendance found for the selected filters</p>
        </div>
      ) : (
        <>
          {/* Mobile View */}
          <div className="space-y-4 lg:hidden">
            {attendance.map((record) => (
              <div key={record._id} className="card">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                      <FiClock className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {record.userId?.name}
                      </h3>
                      <p className="text-sm text-gray-600">{record.employeeId}</p>
                    </div>
                  </div>
                  <span className="badge badge-success">Present</span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-gray-500">Date</p>
                    <p className="font-medium text-gray-900">
                      {format(new Date(record.date), 'MMM dd, yyyy')}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500">Time</p>
                    <p className="font-medium text-gray-900">{record.time}</p>
                  </div>
                </div>

                <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-start gap-2 text-sm">
                    <FiMapPin className="w-4 h-4 text-gray-400 mt-0.5" />
                    <div>
                      <p className="font-mono text-xs text-gray-700">
                        {record.location.lat.toFixed(6)}, {record.location.long.toFixed(6)}
                      </p>
                      {record.location.accuracy && (
                        <p className="text-xs text-gray-500 mt-1">
                          Accuracy: ±{Math.round(record.location.accuracy)}m
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table */}
          <div className="hidden lg:block card overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Employee
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Date
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Time
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Location
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {attendance.map((record) => (
                  <tr key={record._id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <div>
                        <p className="font-medium text-gray-900">{record.userId?.name}</p>
                        <p className="text-sm text-gray-500">{record.employeeId}</p>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {format(new Date(record.date), 'MMM dd, yyyy')}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">{record.time}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-start gap-2">
                        <FiMapPin className="w-4 h-4 text-gray-400 mt-0.5" />
                        <div className="text-sm">
                          <p className="font-mono text-xs text-gray-700">
                            {record.location.lat.toFixed(6)}, {record.location.long.toFixed(6)}
                          </p>
                          {record.location.accuracy && (
                            <p className="text-xs text-gray-500">
                              ±{Math.round(record.location.accuracy)}m
                            </p>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="badge badge-success">Present</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </Layout>
  );
};

export default AttendanceManagement;
