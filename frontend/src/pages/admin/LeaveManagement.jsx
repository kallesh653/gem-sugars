import { useState, useEffect } from 'react';
import { FiCalendar, FiCheck, FiX, FiDownload } from 'react-icons/fi';
import Layout from '../../components/Layout';
import api from '../../utils/api';
import toast from 'react-hot-toast';
import { format, differenceInDays } from 'date-fns';
import { exportLeavesToExcel } from '../../utils/excelExport';

const LeaveManagement = () => {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('Pending');
  const [processingId, setProcessingId] = useState(null);

  useEffect(() => {
    fetchLeaves();
  }, [filter]);

  const fetchLeaves = async () => {
    setLoading(true);
    try {
      const params = filter !== 'all' ? { status: filter } : {};
      const { data } = await api.get('/leaves', { params });
      setLeaves(data.leaves);
    } catch (error) {
      toast.error('Failed to load leave requests');
    } finally {
      setLoading(false);
    }
  };

  const handleLeaveAction = async (leaveId, status, remarks = '') => {
    setProcessingId(leaveId);
    try {
      const { data } = await api.put(`/leaves/${leaveId}/status`, {
        status,
        adminRemarks: remarks,
      });
      toast.success(data.message);
      fetchLeaves();
    } catch (error) {
      const message = error.response?.data?.message || `Failed to ${status.toLowerCase()} leave`;
      toast.error(message);
    } finally {
      setProcessingId(null);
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

  const handleExportToExcel = () => {
    if (leaves.length === 0) {
      toast.error('No data to export');
      return;
    }
    try {
      exportLeavesToExcel(leaves);
      toast.success('Leave records exported successfully!');
    } catch (error) {
      toast.error('Failed to export records');
    }
  };

  return (
    <Layout title="Leave Management">
      {/* Header with Export Button */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex gap-2 overflow-x-auto">
        {['Pending', 'Approved', 'Rejected', 'all'].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 rounded-lg font-medium transition whitespace-nowrap ${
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
          onClick={handleExportToExcel}
          className="btn-success flex items-center gap-2 whitespace-nowrap"
        >
          <FiDownload className="w-5 h-5" />
          <span>Export to Excel</span>
        </button>
      </div>

      {/* Loading State */}
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      ) : leaves.length === 0 ? (
        <div className="card text-center py-12">
          <FiCalendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No Leave Requests</h3>
          <p className="text-gray-600">No {filter !== 'all' && filter.toLowerCase()} leave requests found</p>
        </div>
      ) : (
        <div className="space-y-4">
          {leaves.map((leave) => (
            <div key={leave._id} className="card">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {leave.userId?.name?.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 text-lg">
                      {leave.userId?.name}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {leave.userId?.employeeId} • {leave.userId?.department}
                    </p>
                  </div>
                </div>
                <span className={`badge ${getStatusBadge(leave.status)}`}>
                  {leave.status}
                </span>
              </div>

              {/* Leave Details */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4 p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Leave Type</p>
                  <p className="font-semibold text-gray-900">{leave.type}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Duration</p>
                  <p className="font-semibold text-gray-900">
                    {format(new Date(leave.startDate), 'MMM dd')} - {format(new Date(leave.endDate), 'MMM dd, yyyy')}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Total Days</p>
                  <p className="font-semibold text-gray-900">
                    {calculateDays(leave.startDate, leave.endDate)} day(s)
                  </p>
                </div>
              </div>

              {/* Reason */}
              <div className="mb-4">
                <p className="text-sm font-medium text-gray-700 mb-2">Reason:</p>
                <p className="text-sm text-gray-600 bg-blue-50 p-3 rounded-lg">
                  {leave.reason}
                </p>
              </div>

              {/* Admin Actions - Only for Pending Leaves */}
              {leave.status === 'Pending' && (
                <div className="flex gap-3 pt-4 border-t border-gray-200">
                  <button
                    onClick={() => handleLeaveAction(leave._id, 'Approved')}
                    disabled={processingId === leave._id}
                    className="flex-1 btn-success flex items-center justify-center gap-2"
                  >
                    <FiCheck className="w-5 h-5" />
                    <span>{processingId === leave._id ? 'Processing...' : 'Approve'}</span>
                  </button>
                  <button
                    onClick={() => {
                      const remarks = prompt('Enter reason for rejection (optional):');
                      if (remarks !== null) {
                        handleLeaveAction(leave._id, 'Rejected', remarks);
                      }
                    }}
                    disabled={processingId === leave._id}
                    className="flex-1 btn-danger flex items-center justify-center gap-2"
                  >
                    <FiX className="w-5 h-5" />
                    <span>{processingId === leave._id ? 'Processing...' : 'Reject'}</span>
                  </button>
                </div>
              )}

              {/* Approval Info - For Processed Leaves */}
              {leave.status !== 'Pending' && (
                <div className="pt-4 border-t border-gray-200">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-gray-600">
                      {leave.status} by {leave.approvedBy?.name || 'Admin'}
                    </span>
                    <span className="text-gray-500">
                      {format(new Date(leave.approvedAt), 'MMM dd, yyyy')}
                    </span>
                  </div>
                  {leave.adminRemarks && (
                    <div className="p-3 bg-yellow-50 rounded-lg">
                      <p className="text-xs font-medium text-yellow-900 mb-1">Admin Remarks:</p>
                      <p className="text-sm text-yellow-800">{leave.adminRemarks}</p>
                    </div>
                  )}
                </div>
              )}

              {/* Applied Date */}
              <div className="mt-3 text-xs text-gray-500">
                Applied on {format(new Date(leave.createdAt), 'MMM dd, yyyy HH:mm')}
              </div>
            </div>
          ))}
        </div>
      )}
    </Layout>
  );
};

export default LeaveManagement;
