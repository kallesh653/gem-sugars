import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiMapPin, FiCheckCircle, FiAlertCircle, FiNavigation } from 'react-icons/fi';
import Layout from '../../components/Layout';
import api from '../../utils/api';
import toast from 'react-hot-toast';

const MarkAttendance = () => {
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [gettingLocation, setGettingLocation] = useState(false);
  const [todayAttendance, setTodayAttendance] = useState(null);
  const [checkingStatus, setCheckingStatus] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    checkTodayAttendance();
  }, []);

  const checkTodayAttendance = async () => {
    try {
      const { data } = await api.get('/attendance/today');
      if (data.marked) {
        setTodayAttendance(data.attendance);
      }
    } catch (error) {
      console.error('Error checking attendance:', error);
    } finally {
      setCheckingStatus(false);
    }
  };

  const getLocation = () => {
    if (!navigator.geolocation) {
      toast.error('Geolocation is not supported by your browser');
      return;
    }

    setGettingLocation(true);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          long: position.coords.longitude,
          accuracy: position.coords.accuracy,
        });
        setGettingLocation(false);
        toast.success('Location retrieved successfully!');
      },
      (error) => {
        setGettingLocation(false);
        let message = 'Unable to retrieve location';

        switch (error.code) {
          case error.PERMISSION_DENIED:
            message = 'Location permission denied. Please enable GPS and grant location access.';
            break;
          case error.POSITION_UNAVAILABLE:
            message = 'Location information is unavailable.';
            break;
          case error.TIMEOUT:
            message = 'Location request timed out.';
            break;
        }

        toast.error(message);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  };

  const markAttendance = async () => {
    if (!location) {
      toast.error('Please get your location first');
      return;
    }

    setLoading(true);

    try {
      const { data } = await api.post('/attendance/mark', {
        location,
        deviceInfo: navigator.userAgent,
      });

      toast.success(data.message);
      setTodayAttendance(data.attendance);

      // Navigate to dashboard after 2 seconds
      setTimeout(() => {
        navigate('/employee/dashboard');
      }, 2000);
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to mark attendance';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  if (checkingStatus) {
    return (
      <Layout title="Mark Attendance">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      </Layout>
    );
  }

  // Already marked today
  if (todayAttendance) {
    return (
      <Layout title="Mark Attendance">
        <div className="max-w-md mx-auto">
          <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-2xl p-8 text-center shadow-xl">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-6">
              <FiCheckCircle className="w-12 h-12" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Attendance Already Marked!</h2>
            <p className="text-green-100 mb-6">
              You marked your attendance today at {todayAttendance.time}
            </p>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 mb-6">
              <div className="flex items-center justify-center gap-2 text-sm">
                <FiMapPin className="w-4 h-4" />
                <span>
                  {todayAttendance.location.lat.toFixed(6)}, {todayAttendance.location.long.toFixed(6)}
                </span>
              </div>
              {todayAttendance.location.accuracy && (
                <p className="text-xs text-green-100 mt-2">
                  Accuracy: ±{Math.round(todayAttendance.location.accuracy)}m
                </p>
              )}
            </div>

            <button
              onClick={() => navigate('/employee/dashboard')}
              className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-green-50 transition"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="Mark Attendance">
      <div className="max-w-md mx-auto">
        <div className="card">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-primary-100 rounded-full mb-4">
              <FiNavigation className="w-10 h-10 text-primary-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Mark Your Attendance</h2>
            <p className="text-gray-600">Please enable GPS and get your location</p>
          </div>

          {/* Instructions */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <div className="flex gap-3">
              <FiAlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-blue-900">
                <p className="font-semibold mb-1">Important:</p>
                <ul className="list-disc list-inside space-y-1 text-blue-800">
                  <li>Make sure GPS is enabled on your device</li>
                  <li>Allow location access when prompted</li>
                  <li>You can mark attendance only once per day</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Location Status */}
          {location ? (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
              <div className="flex items-center gap-3 mb-3">
                <FiCheckCircle className="w-5 h-5 text-green-600" />
                <span className="font-semibold text-green-900">Location Retrieved</span>
              </div>
              <div className="text-sm text-green-800 space-y-2">
                <div className="flex items-start gap-2">
                  <FiMapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-mono">{location.lat.toFixed(6)}, {location.long.toFixed(6)}</p>
                    {location.accuracy && (
                      <p className="text-xs text-green-600 mt-1">
                        Accuracy: ±{Math.round(location.accuracy)} meters
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-6">
              <div className="flex items-center gap-3">
                <FiMapPin className="w-5 h-5 text-gray-400" />
                <span className="text-gray-600">Location not retrieved yet</span>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="space-y-3">
            <button
              onClick={getLocation}
              disabled={gettingLocation}
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              {gettingLocation ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Getting Location...</span>
                </>
              ) : (
                <>
                  <FiNavigation className="w-5 h-5" />
                  <span>{location ? 'Refresh Location' : 'Get Location'}</span>
                </>
              )}
            </button>

            <button
              onClick={markAttendance}
              disabled={!location || loading}
              className="btn-success w-full flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Marking...</span>
                </>
              ) : (
                <>
                  <FiCheckCircle className="w-5 h-5" />
                  <span>Mark Attendance</span>
                </>
              )}
            </button>
          </div>

          {/* Current Time Display */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-500">Current Time</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">
              {new Date().toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
                hour12: true,
              })}
            </p>
            <p className="text-sm text-gray-500 mt-1">
              {new Date().toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default MarkAttendance;
