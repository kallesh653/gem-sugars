import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiUser } from 'react-icons/fi';
import Layout from '../../components/Layout';
import api from '../../utils/api';
import toast from 'react-hot-toast';

const AddEmployee = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    employeeId: '',
    name: '',
    email: '',
    phone: '',
    address: '',
    department: '',
    designation: '',
    joiningDate: new Date().toISOString().split('T')[0],
    password: 'employee123',
    leaveBalance: {
      cl: 12,
      sl: 12,
      gl: 10,
    },
  });

  useEffect(() => {
    generateEmployeeId();
  }, []);

  const generateEmployeeId = async () => {
    try {
      const { data } = await api.get('/employees/generate-id');
      setFormData((prev) => ({ ...prev, employeeId: data.employeeId }));
    } catch (error) {
      console.error('Failed to generate employee ID');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data } = await api.post('/employees', formData);
      toast.success(data.message);
      navigate('/admin/employees');
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to create employee';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout title="Add Employee">
      <div className="max-w-3xl mx-auto">
        <div className="card">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-primary-50 rounded-lg">
              <FiUser className="w-6 h-6 text-primary-600" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900">New Employee</h3>
              <p className="text-sm text-gray-600">Fill in the employee details</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Information */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Basic Information</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Employee ID *
                  </label>
                  <input
                    type="text"
                    value={formData.employeeId}
                    onChange={(e) => setFormData({ ...formData, employeeId: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter full name"
                    className="input-field"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="Enter phone number"
                    className="input-field"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email (Optional)
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Enter email"
                    className="input-field"
                  />
                </div>
              </div>
            </div>

            {/* Job Details */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Job Details</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Department
                  </label>
                  <input
                    type="text"
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    placeholder="e.g., Production, Sales, HR"
                    className="input-field"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Designation
                  </label>
                  <input
                    type="text"
                    value={formData.designation}
                    onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                    placeholder="e.g., Field Officer, Manager"
                    className="input-field"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Joining Date *
                  </label>
                  <input
                    type="date"
                    value={formData.joiningDate}
                    onChange={(e) => setFormData({ ...formData, joiningDate: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Initial Password *
                  </label>
                  <input
                    type="text"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    placeholder="Default: employee123"
                    className="input-field"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Address */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Address
              </label>
              <textarea
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                rows="3"
                placeholder="Enter complete address"
                className="input-field resize-none"
              />
            </div>

            {/* Leave Balance */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Initial Leave Balance</h4>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Casual Leave (CL)
                  </label>
                  <input
                    type="number"
                    value={formData.leaveBalance.cl}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        leaveBalance: { ...formData.leaveBalance, cl: parseInt(e.target.value) },
                      })
                    }
                    min="0"
                    className="input-field"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Sick Leave (SL)
                  </label>
                  <input
                    type="number"
                    value={formData.leaveBalance.sl}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        leaveBalance: { ...formData.leaveBalance, sl: parseInt(e.target.value) },
                      })
                    }
                    min="0"
                    className="input-field"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    General Leave (GL)
                  </label>
                  <input
                    type="number"
                    value={formData.leaveBalance.gl}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        leaveBalance: { ...formData.leaveBalance, gl: parseInt(e.target.value) },
                      })
                    }
                    min="0"
                    className="input-field"
                  />
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-4 border-t border-gray-200">
              <button type="submit" disabled={loading} className="btn-primary flex-1">
                {loading ? 'Creating...' : 'Create Employee'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/admin/employees')}
                className="btn-secondary flex-1"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
};

export default AddEmployee;
