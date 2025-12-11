import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiUsers, FiCheckCircle, FiXCircle, FiClock } from 'react-icons/fi';
import Layout from '../../components/Layout';
import StatsCard from '../../components/StatsCard';
import api from '../../utils/api';
import toast from 'react-hot-toast';
import { format } from 'date-fns';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const AdminDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const { data } = await api.get('/dashboard/admin');
      setDashboardData(data.data);
    } catch (error) {
      toast.error('Failed to load dashboard');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Layout title="Admin Dashboard">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      </Layout>
    );
  }

  const {
    totalEmployees,
    presentToday,
    absentToday,
    pendingLeaves,
    recentLeaves,
    todayAttendanceList,
    attendanceTrend,
  } = dashboardData || {};

  return (
    <Layout title="Admin Dashboard">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsCard
          title="Total Employees"
          value={totalEmployees || 0}
          icon={FiUsers}
          color="blue"
        />
        <StatsCard
          title="Present Today"
          value={presentToday || 0}
          icon={FiCheckCircle}
          color="green"
        />
        <StatsCard
          title="Absent Today"
          value={absentToday || 0}
          icon={FiXCircle}
          color="red"
        />
        <StatsCard
          title="Pending Leaves"
          value={pendingLeaves || 0}
          icon={FiClock}
          color="yellow"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Attendance Trend Chart */}
        <div className="card">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Weekly Attendance Trend</h3>
          {attendanceTrend && attendanceTrend.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={attendanceTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 12 }}
                  tickFormatter={(value) => format(new Date(value), 'MMM dd')}
                />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip
                  labelFormatter={(value) => format(new Date(value), 'MMM dd, yyyy')}
                  formatter={(value) => [`${value} employees`, 'Present']}
                />
                <Line
                  type="monotone"
                  dataKey="count"
                  stroke="#0ea5e9"
                  strokeWidth={2}
                  dot={{ fill: '#0ea5e9' }}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-64 flex items-center justify-center text-gray-500">
              No data available
            </div>
          )}
        </div>

        {/* Recent Leave Requests */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-900">Recent Leave Requests</h3>
            <button
              onClick={() => navigate('/admin/leaves')}
              className="text-sm text-primary-600 hover:text-primary-700 font-medium"
            >
              View All
            </button>
          </div>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {recentLeaves && recentLeaves.length > 0 ? (
              recentLeaves.map((leave) => (
                <div key={leave._id} className="p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium text-gray-900">
                        {leave.userId?.name}
                        <span className="text-sm text-gray-500 ml-2">
                          ({leave.userId?.employeeId})
                        </span>
                      </p>
                      <p className="text-sm text-gray-600 mt-1">
                        {leave.type} - {format(new Date(leave.startDate), 'MMM dd')} to{' '}
                        {format(new Date(leave.endDate), 'MMM dd')}
                      </p>
                    </div>
                    <span className={`badge ${
                      leave.status === 'Pending' ? 'badge-warning' :
                      leave.status === 'Approved' ? 'badge-success' : 'badge-danger'
                    }`}>
                      {leave.status}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center text-gray-500 py-8">No recent leave requests</p>
            )}
          </div>
        </div>
      </div>

      {/* Today's Attendance */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-gray-900">Today's Attendance</h3>
          <button
            onClick={() => navigate('/admin/attendance')}
            className="text-sm text-primary-600 hover:text-primary-700 font-medium"
          >
            View All
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Employee
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Department
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Time
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {todayAttendanceList && todayAttendanceList.length > 0 ? (
                todayAttendanceList.map((record) => (
                  <tr key={record._id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <div>
                        <p className="font-medium text-gray-900">{record.userId?.name}</p>
                        <p className="text-sm text-gray-500">{record.userId?.employeeId}</p>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {record.userId?.department || 'N/A'}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">{record.time}</td>
                    <td className="px-4 py-3">
                      <span className="badge badge-success">Present</span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="px-4 py-8 text-center text-gray-500">
                    No attendance marked today
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
};

export default AdminDashboard;
