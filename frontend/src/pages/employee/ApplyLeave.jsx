import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiCalendar, FiFileText } from 'react-icons/fi';
import Layout from '../../components/Layout';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import toast from 'react-hot-toast';

const ApplyLeave = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    type: 'CL',
    startDate: '',
    endDate: '',
    reason: '',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data } = await api.post('/leaves', formData);
      toast.success(data.message);
      navigate('/employee/leave-history');
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to apply leave';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const leaveTypes = [
    { value: 'CL', label: 'Casual Leave', balance: user?.leaveBalance?.cl },
    { value: 'SL', label: 'Sick Leave', balance: user?.leaveBalance?.sl },
    { value: 'GL', label: 'General Leave', balance: user?.leaveBalance?.gl },
  ];

  return (
    <Layout title="Apply Leave">
      <div className="max-w-2xl mx-auto">
        {/* Leave Balance */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {leaveTypes.map((type) => (
            <div key={type.value} className="card text-center">
              <p className="text-sm text-gray-600 mb-1">{type.label}</p>
              <p className="text-2xl font-bold text-primary-600">{type.balance}</p>
              <p className="text-xs text-gray-500">days available</p>
            </div>
          ))}
        </div>

        {/* Application Form */}
        <div className="card">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-primary-50 rounded-lg">
              <FiFileText className="w-6 h-6 text-primary-600" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900">Leave Application</h3>
              <p className="text-sm text-gray-600">Fill in the details below</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Leave Type *
              </label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="input-field"
                required
              >
                {leaveTypes.map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.label} ({type.balance} available)
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Start Date *
                </label>
                <input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  min={new Date().toISOString().split('T')[0]}
                  className="input-field"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  End Date *
                </label>
                <input
                  type="date"
                  value={formData.endDate}
                  onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                  min={formData.startDate || new Date().toISOString().split('T')[0]}
                  className="input-field"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Reason *
              </label>
              <textarea
                value={formData.reason}
                onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                rows="4"
                placeholder="Please provide a reason for your leave..."
                className="input-field resize-none"
                required
              />
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                disabled={loading}
                className="btn-primary flex-1"
              >
                {loading ? 'Submitting...' : 'Submit Application'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/employee/leave-history')}
                className="btn-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>

        {/* Instructions */}
        <div className="card mt-6 bg-blue-50 border border-blue-200">
          <h4 className="font-semibold text-blue-900 mb-2">Important Notes:</h4>
          <ul className="list-disc list-inside space-y-1 text-sm text-blue-800">
            <li>Leave applications must be submitted in advance</li>
            <li>You cannot apply for past dates</li>
            <li>Make sure you have sufficient leave balance</li>
            <li>Applications are subject to admin approval</li>
          </ul>
        </div>
      </div>
    </Layout>
  );
};

export default ApplyLeave;
