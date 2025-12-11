import { useState, useEffect } from 'react';
import { FiCheckCircle, FiMapPin, FiCalendar } from 'react-icons/fi';
import Layout from '../../components/Layout';
import api from '../../utils/api';
import toast from 'react-hot-toast';
import { format } from 'date-fns';

const AttendanceHistory = () => {
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState({
    month: new Date().getMonth() + 1,
    year: new Date().getFullYear(),
  });

  useEffect(() => {
    fetchAttendance();
  }, [filter]);

  const fetchAttendance = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/attendance/my-history', {
        params: filter,
      });
      setAttendance(data.attendance);
    } catch (error) {
      toast.error('Failed to load attendance history');
    } finally {
      setLoading(false);
    }
  };

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const years = Array.from({ length: 5 }, (_, i) => new Date().getFullYear() - i);

  return (
    <Layout title="Attendance History">
      {/* Filters */}
      <div className="card mb-6">
        <div className="grid grid-cols-2 gap-4">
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
        </div>
      </div>

      {/* Stats */}
      <div className="card mb-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600">Total Days Present</p>
            <p className="text-3xl font-bold text-primary-600">{attendance.length}</p>
          </div>
          <div className="p-4 bg-primary-50 rounded-xl">
            <FiCheckCircle className="w-8 h-8 text-primary-600" />
          </div>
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
          <p className="text-gray-600">No attendance found for the selected period</p>
        </div>
      ) : (
        <div className="space-y-3">
          {attendance.map((record) => (
            <div key={record._id} className="card">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-green-50 rounded-lg">
                    <FiCheckCircle className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">
                      {format(new Date(record.date), 'EEEE, MMMM dd, yyyy')}
                    </p>
                    <p className="text-sm text-gray-600 mt-1">
                      Marked at {record.time}
                    </p>
                    <div className="flex items-center gap-2 mt-2 text-sm text-gray-500">
                      <FiMapPin className="w-4 h-4" />
                      <span className="font-mono text-xs">
                        {record.location.lat.toFixed(4)}, {record.location.long.toFixed(4)}
                      </span>
                    </div>
                    {record.location.accuracy && (
                      <p className="text-xs text-gray-400 mt-1">
                        Accuracy: ±{Math.round(record.location.accuracy)}m
                      </p>
                    )}
                  </div>
                </div>
                <span className="badge badge-success">Present</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </Layout>
  );
};

export default AttendanceHistory;
