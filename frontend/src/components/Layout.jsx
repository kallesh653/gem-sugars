import { useAuth } from '../context/AuthContext';
import { Link, useLocation } from 'react-router-dom';
import {
  FiHome,
  FiUsers,
  FiCheckCircle,
  FiFileText,
  FiBarChart2,
  FiLogOut,
  FiUser,
  FiCalendar,
  FiClock,
} from 'react-icons/fi';

const Layout = ({ children, title }) => {
  const { user, logout, isAdmin } = useAuth();
  const location = useLocation();

  const employeeMenu = [
    { name: 'Dashboard', path: '/employee/dashboard', icon: FiHome },
    { name: 'Mark Attendance', path: '/employee/mark-attendance', icon: FiCheckCircle },
    { name: 'Attendance History', path: '/employee/attendance-history', icon: FiClock },
    { name: 'Apply Leave', path: '/employee/apply-leave', icon: FiCalendar },
    { name: 'Leave History', path: '/employee/leave-history', icon: FiFileText },
    { name: 'Profile', path: '/employee/profile', icon: FiUser },
  ];

  const adminMenu = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: FiHome },
    { name: 'Employees', path: '/admin/employees', icon: FiUsers },
    { name: 'Attendance', path: '/admin/attendance', icon: FiCheckCircle },
    { name: 'Leave Requests', path: '/admin/leaves', icon: FiCalendar },
    { name: 'Reports', path: '/admin/reports', icon: FiBarChart2 },
  ];

  const menu = isAdmin ? adminMenu : employeeMenu;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Header - Mobile & Desktop */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-lg font-bold text-primary-600">GEM SUGARS</h1>
              <p className="text-xs text-gray-500">Attendance System</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-gray-900">{user?.name}</p>
                <p className="text-xs text-gray-500">{user?.employeeId}</p>
              </div>
              <button
                onClick={logout}
                className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                title="Logout"
              >
                <FiLogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar - Desktop Only */}
        <aside className="hidden lg:block w-64 bg-white border-r border-gray-200 min-h-[calc(100vh-64px)] sticky top-16">
          <nav className="p-4 space-y-1">
            {menu.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                    isActive
                      ? 'bg-primary-50 text-primary-700 font-medium'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 pb-20 lg:pb-6">
          <div className="p-4 max-w-7xl mx-auto">
            {title && (
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
              </div>
            )}
            {children}
          </div>
        </main>
      </div>

      {/* Bottom Navigation - Mobile Only */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-40">
        <div className="flex justify-around items-center py-2">
          {menu.slice(0, 5).map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition ${
                  isActive ? 'text-primary-600' : 'text-gray-600'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs font-medium">{item.name.split(' ')[0]}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
};

export default Layout;
