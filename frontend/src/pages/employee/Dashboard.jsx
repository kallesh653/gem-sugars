import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiCheckCircle, FiClock, FiCalendar, FiAlertCircle } from 'react-icons/fi';
import Layout from '../../components/Layout';
import StatsCard from '../../components/StatsCard';
import api from '../../utils/api';
import toast from 'react-hot-toast';
import { format } from 'date-fns';

const EmployeeDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const { data } = await api.get('/dashboard/employee');
      setDashboardData(data.data);
    } catch (error) {
      toast.error('Failed to load dashboard');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Layout title="Dashboard">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      </Layout>
    );
  }

  const { todayAttendance, monthlyAttendance, leaveBalance, pendingLeaves, recentLeaves } =
    dashboardData || {};

  return (
    <Layout title="Dashboard">
      {/* Today's Status */}
      <div className="mb-6">
        {todayAttendance?.marked ? (
          <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl p-6 shadow-lg">
            <div className="flex items-center gap-3 mb-2">
              <FiCheckCircle className="w-8 h-8" />
              <div>
                <h3 className="text-xl font-bold">Attendance Marked</h3>
                <p className="text-green-100">Today at {todayAttendance.time}</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FiAlertCircle className="w-8 h-8" />
                <div>
                  <h3 className="text-xl font-bold">Attendance Not Marked</h3>
                  <p className="text-orange-100">Mark your attendance now</p>
                </div>
              </div>
              <button
                onClick={() => navigate('/employee/mark-attendance')}
                className="bg-white text-orange-600 px-6 py-2.5 rounded-lg font-semibold hover:bg-orange-50 transition"
              >
                Mark Now
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsCard
          title="This Month"
          value={monthlyAttendance || 0}
          icon={FiClock}
          color="blue"
          subtext="Days Present"
        />
        <StatsCard
          title="CL Balance"
          value={leaveBalance?.cl || 0}
          icon={FiCalendar}
          color="green"
          subtext="Casual Leave"
        />
        <StatsCard
          title="SL Balance"
          value={leaveBalance?.sl || 0}
          icon={FiCalendar}
          color="yellow"
          subtext="Sick Leave"
        />
        <StatsCard
          title="GL Balance"
          value={leaveBalance?.gl || 0}
          icon={FiCalendar}
          color="purple"
          subtext="General Leave"
        />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <button
          onClick={() => navigate('/employee/mark-attendance')}
          className="card hover:shadow-md transition text-center"
        >
          <FiCheckCircle className="w-8 h-8 text-primary-600 mx-auto mb-2" />
          <p className="font-medium text-gray-900">Mark Attendance</p>
        </button>
        <button
          onClick={() => navigate('/employee/apply-leave')}
          className="card hover:shadow-md transition text-center"
        >
          <FiCalendar className="w-8 h-8 text-primary-600 mx-auto mb-2" />
          <p className="font-medium text-gray-900">Apply Leave</p>
        </button>
        <button
          onClick={() => navigate('/employee/attendance-history')}
          className="card hover:shadow-md transition text-center"
        >
          <FiClock className="w-8 h-8 text-primary-600 mx-auto mb-2" />
          <p className="font-medium text-gray-900">Attendance History</p>
        </button>
        <button
          onClick={() => navigate('/employee/leave-history')}
          className="card hover:shadow-md transition text-center"
        >
          <FiCalendar className="w-8 h-8 text-primary-600 mx-auto mb-2" />
          <p className="font-medium text-gray-900">Leave History</p>
        </button>
      </div>

      {/* Recent Leave Applications */}
      {recentLeaves && recentLeaves.length > 0 && (
        <div className="card">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Leave Applications</h3>
          <div className="space-y-3">
            {recentLeaves.map((leave) => (
              <div
                key={leave._id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
              >
                <div>
                  <p className="font-medium text-gray-900">
                    {leave.type} - {format(new Date(leave.startDate), 'MMM dd')} to{' '}
                    {format(new Date(leave.endDate), 'MMM dd, yyyy')}
                  </p>
                  <p className="text-sm text-gray-600 mt-1">{leave.reason}</p>
                </div>
                <span
                  className={`badge ${
                    leave.status === 'Approved'
                      ? 'badge-success'
                      : leave.status === 'Rejected'
                      ? 'badge-danger'
                      : 'badge-warning'
                  }`}
                >
                  {leave.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </Layout>
  );
};

export default EmployeeDashboard;
