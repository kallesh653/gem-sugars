import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { FiUser } from 'react-icons/fi';
import Layout from '../../components/Layout';
import api from '../../utils/api';
import toast from 'react-hot-toast';

const EditEmployee = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [fetchingEmployee, setFetchingEmployee] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    department: '',
    designation: '',
    status: 'active',
    leaveBalance: {
      cl: 0,
      sl: 0,
      gl: 0,
    },
  });

  useEffect(() => {
    fetchEmployee();
  }, [id]);

  const fetchEmployee = async () => {
    try {
      const { data } = await api.get(`/employees/${id}`);
      const employee = data.employee;
      setFormData({
        name: employee.name,
        email: employee.email || '',
        phone: employee.phone,
        address: employee.address || '',
        department: employee.department || '',
        designation: employee.designation || '',
        status: employee.status,
        leaveBalance: employee.leaveBalance,
      });
    } catch (error) {
      toast.error('Failed to load employee details');
      navigate('/admin/employees');
    } finally {
      setFetchingEmployee(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data } = await api.put(`/employees/${id}`, formData);
      toast.success(data.message);
      navigate('/admin/employees');
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to update employee';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  if (fetchingEmployee) {
    return (
      <Layout title="Edit Employee">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="Edit Employee">
      <div className="max-w-3xl mx-auto">
        <div className="card">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-primary-50 rounded-lg">
              <FiUser className="w-6 h-6 text-primary-600" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900">Edit Employee</h3>
              <p className="text-sm text-gray-600">Update employee details</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Information */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Basic Information</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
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
                    className="input-field"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="input-field"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Status *
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="input-field"
                    required
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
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
                    className="input-field"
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
                className="input-field resize-none"
              />
            </div>

            {/* Leave Balance */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Leave Balance</h4>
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
                {loading ? 'Updating...' : 'Update Employee'}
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

export default EditEmployee;
