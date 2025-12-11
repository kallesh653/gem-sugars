import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiCalendar, FiPlus, FiX } from 'react-icons/fi';
import Layout from '../../components/Layout';
import api from '../../utils/api';
import toast from 'react-hot-toast';
import { format, differenceInDays } from 'date-fns';

const LeaveHistory = () => {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const navigate = useNavigate();

  useEffect(() => {
    fetchLeaves();
  }, [filter]);

  const fetchLeaves = async () => {
    setLoading(true);
    try {
      const params = filter !== 'all' ? { status: filter } : {};
      const { data } = await api.get('/leaves/my-leaves', { params });
      setLeaves(data.leaves);
    } catch (error) {
      toast.error('Failed to load leave history');
    } finally {
      setLoading(false);
    }
  };

  const cancelLeave = async (leaveId) => {
    if (!confirm('Are you sure you want to cancel this leave application?')) {
      return;
    }

    try {
      const { data } = await api.delete(`/leaves/${leaveId}`);
      toast.success(data.message);
      fetchLeaves();
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to cancel leave';
      toast.error(message);
    }
  };

  const calculateDays = (startDate, endDate) => {
    return differenceInDays(new Date(endDate), new Date(startDate)) + 1;
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Approved':
        return 'badge-success';
      case 'Rejected':
        return 'badge-danger';
      case 'Pending':
        return 'badge-warning';
      default:
        return 'badge-info';
    }
  };

  const filteredLeaves = leaves;

  return (
    <Layout title="Leave History">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div className="flex gap-2 flex-wrap">
          {['all', 'Pending', 'Approved', 'Rejected'].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                filter === status
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>

        <button
          onClick={() => navigate('/employee/apply-leave')}
          className="btn-primary flex items-center gap-2"
        >
          <FiPlus className="w-5 h-5" />
          <span>Apply Leave</span>
        </button>
      </div>

      {/* Loading State */}
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      ) : filteredLeaves.length === 0 ? (
        <div className="card text-center py-12">
          <FiCalendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No Leave Applications</h3>
          <p className="text-gray-600 mb-6">You haven't applied for any leaves yet</p>
          <button
            onClick={() => navigate('/employee/apply-leave')}
            className="btn-primary inline-flex items-center gap-2"
          >
            <FiPlus className="w-5 h-5" />
            <span>Apply Leave</span>
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredLeaves.map((leave) => (
            <div key={leave._id} className="card">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary-50 rounded-lg">
                    <FiCalendar className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-gray-900">{leave.type}</h3>
                      <span className={`badge ${getStatusBadge(leave.status)}`}>
                        {leave.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">
                      {format(new Date(leave.startDate), 'MMM dd, yyyy')} -{' '}
                      {format(new Date(leave.endDate), 'MMM dd, yyyy')}
                    </p>
                    <p className="text-sm text-gray-500 mt-1">
                      Duration: {calculateDays(leave.startDate, leave.endDate)} day(s)
                    </p>
                  </div>
                </div>

                {leave.status === 'Pending' && (
                  <button
                    onClick={() => cancelLeave(leave._id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                    title="Cancel Leave"
                  >
                    <FiX className="w-5 h-5" />
                  </button>
                )}
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm font-medium text-gray-700 mb-1">Reason:</p>
                <p className="text-sm text-gray-600">{leave.reason}</p>
              </div>

              {leave.status !== 'Pending' && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">
                      {leave.status} by {leave.approvedBy?.name || 'Admin'}
                    </span>
                    <span className="text-gray-500">
                      {format(new Date(leave.approvedAt), 'MMM dd, yyyy')}
                    </span>
                  </div>
                  {leave.adminRemarks && (
                    <div className="mt-2 p-3 bg-blue-50 rounded-lg">
                      <p className="text-xs font-medium text-blue-900 mb-1">Admin Remarks:</p>
                      <p className="text-sm text-blue-800">{leave.adminRemarks}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </Layout>
  );
};

export default LeaveHistory;
