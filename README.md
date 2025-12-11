# 🏭 GEM SUGARS - GPS Attendance & Leave Management System

A complete, professional GPS-based attendance and leave management system built with modern web technologies. Features mobile-friendly design, real-time GPS tracking, and comprehensive admin controls.

![Tech Stack](https://img.shields.io/badge/React-18.2-blue)
![Node.js](https://img.shields.io/badge/Node.js-20.x-green)
![MongoDB](https://img.shields.io/badge/MongoDB-7.x-brightgreen)
![License](https://img.shields.io/badge/License-MIT-yellow)

---

## ✨ Features

### 🔐 Authentication & Authorization
- JWT-based secure authentication
- Role-based access control (Admin & Employee)
- Password encryption with bcrypt
- Session management

### 📱 Mobile-First Design
- Fully responsive, mobile-friendly UI
- Progressive Web App (PWA) ready
- Touch-optimized controls
- Native app-like experience

### 📍 GPS Attendance System
- Real-time GPS location tracking
- High-accuracy positioning
- Location history and verification
- One attendance per day validation
- Offline detection and handling

### 👥 Employee Management (Admin)
- Create, read, update, delete employees
- Auto-generated employee IDs
- Department and designation management
- Leave balance configuration
- Employee status management (Active/Inactive)

### 📋 Leave Management
- Multiple leave types (CL, SL, GL)
- Leave application with validation
- Admin approval workflow
- Leave balance tracking
- Automatic deduction on approval
- Email notifications (optional)

### 📊 Advanced Dashboard
- **Employee Dashboard:**
  - Today's attendance status
  - Monthly attendance summary
  - Leave balance overview
  - Recent leave applications
  - Quick action buttons

- **Admin Dashboard:**
  - Total employees count
  - Present/Absent today
  - Pending leave requests
  - Weekly attendance trends (Charts)
  - Recent activity feed

### 📈 Reports & Analytics
- Monthly attendance reports
- Employee-wise attendance
- Department-wise statistics
- Attendance percentage calculations
- Export to CSV (ready)
- Visual charts and graphs

---

## 🛠 Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Express Validator** - Input validation
- **CORS** - Cross-origin resource sharing
- **Dotenv** - Environment variables

### Frontend
- **React 18.2** - UI library
- **Vite** - Build tool
- **React Router v6** - Routing
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **React Hot Toast** - Notifications
- **Recharts** - Data visualization
- **date-fns** - Date utilities
- **React Icons** - Icon library

---

## 📁 Project Structure

```
gem-sugars-attendance/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js     # Authentication logic
│   │   ├── employeeController.js # Employee CRUD
│   │   ├── attendanceController.js # Attendance management
│   │   ├── leaveController.js    # Leave management
│   │   └── dashboardController.js # Dashboard stats
│   ├── middleware/
│   │   └── auth.js               # JWT middleware
│   ├── models/
│   │   ├── User.js               # User/Employee schema
│   │   ├── Attendance.js         # Attendance schema
│   │   └── Leave.js              # Leave schema
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── employeeRoutes.js
│   │   ├── attendanceRoutes.js
│   │   ├── leaveRoutes.js
│   │   └── dashboardRoutes.js
│   ├── scripts/
│   │   └── seedAdmin.js          # Admin seeder
│   ├── utils/
│   │   ├── generateToken.js      # JWT token generator
│   │   └── dateUtils.js          # Date helpers
│   ├── .env                      # Environment variables
│   ├── .env.example              # Environment template
│   ├── package.json
│   └── server.js                 # Entry point
│
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/
    │   │   ├── Layout.jsx        # Main layout
    │   │   ├── Loading.jsx       # Loading component
    │   │   └── StatsCard.jsx     # Stats card component
    │   ├── context/
    │   │   └── AuthContext.jsx   # Auth state management
    │   ├── pages/
    │   │   ├── Login.jsx         # Login page
    │   │   ├── employee/
    │   │   │   ├── Dashboard.jsx
    │   │   │   ├── MarkAttendance.jsx
    │   │   │   ├── AttendanceHistory.jsx
    │   │   │   ├── ApplyLeave.jsx
    │   │   │   ├── LeaveHistory.jsx
    │   │   │   └── Profile.jsx
    │   │   └── admin/
    │   │       ├── Dashboard.jsx
    │   │       ├── EmployeeList.jsx
    │   │       ├── AddEmployee.jsx
    │   │       ├── EditEmployee.jsx
    │   │       ├── AttendanceManagement.jsx
    │   │       ├── LeaveManagement.jsx
    │   │       └── Reports.jsx
    │   ├── utils/
    │   │   └── api.js            # Axios instance
    │   ├── App.jsx               # Main app component
    │   ├── main.jsx              # Entry point
    │   └── index.css             # Global styles
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    └── postcss.config.js
```

---

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (v6 or higher)
- npm or yarn package manager
- Git

### Step 1: Clone the Repository
```bash
cd Desktop
cd "gem sugars1.1"
```

### Step 2: Backend Setup

#### 2.1 Install Dependencies
```bash
cd backend
npm install
```

#### 2.2 Configure Environment Variables
The `.env` file is already created. Update if needed:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/gem-sugars-attendance
JWT_SECRET=gem_sugars_secret_key_2024_attendance_system
JWT_EXPIRE=7d
NODE_ENV=development

# Admin Credentials
ADMIN_EMAIL=admin@gemsugars.com
ADMIN_PASSWORD=Admin@123
```

#### 2.3 Start MongoDB
Make sure MongoDB is running on your system:
```bash
# Windows
net start MongoDB

# macOS/Linux
sudo systemctl start mongod
```

#### 2.4 Seed Admin User
```bash
npm run seed
# Or manually:
node scripts/seedAdmin.js
```

#### 2.5 Start Backend Server
```bash
npm run dev
# Or for production:
npm start
```

Backend will run on: `http://localhost:5000`

### Step 3: Frontend Setup

Open a new terminal:

#### 3.1 Install Dependencies
```bash
cd frontend
npm install
```

#### 3.2 Configure Environment (Optional)
Create `.env` file in frontend directory if needed:
```env
VITE_API_URL=http://localhost:5000/api
```

#### 3.3 Start Development Server
```bash
npm run dev
```

Frontend will run on: `http://localhost:3000`

---

## 🔑 Default Login Credentials

### Admin Account
- **Email:** admin@gemsugars.com
- **Password:** Admin@123

### Employee Account
After admin creates employees, they can login with:
- **Employee ID:** (Assigned by admin, e.g., EMP001)
- **Password:** (Set by admin, default: employee123)

---

## 📱 Usage Guide

### For Employees

#### 1. **Mark Attendance**
1. Login with Employee ID and password
2. Navigate to "Mark Attendance"
3. Click "Get Location" to retrieve GPS coordinates
4. Review location accuracy
5. Click "Mark Attendance" to submit
6. Attendance can only be marked once per day

#### 2. **Apply for Leave**
1. Go to "Apply Leave"
2. Select leave type (CL/SL/GL)
3. Choose start and end dates
4. Provide reason for leave
5. Submit application
6. Wait for admin approval

#### 3. **View History**
- Check attendance history by month
- View all leave applications and their status
- Update profile information
- Change password

### For Admin

#### 1. **Employee Management**
- Add new employees with auto-generated IDs
- Edit employee details and leave balances
- Activate/deactivate employee accounts
- Reset employee passwords

#### 2. **Attendance Management**
- View all attendance records
- Filter by date, employee, or month
- Verify GPS locations
- Export attendance data

#### 3. **Leave Management**
- View pending leave requests
- Approve or reject applications
- Add remarks when rejecting
- Track leave balances

#### 4. **Reports**
- Generate monthly reports
- View attendance percentages
- Export reports to CSV
- Analyze employee performance

---

## 🌐 API Endpoints

### Authentication
```
POST   /api/auth/login              # Login
GET    /api/auth/me                 # Get current user
PUT    /api/auth/profile            # Update profile
PUT    /api/auth/change-password    # Change password
```

### Employees (Admin Only)
```
GET    /api/employees               # Get all employees
POST   /api/employees               # Create employee
GET    /api/employees/:id           # Get single employee
PUT    /api/employees/:id           # Update employee
DELETE /api/employees/:id           # Delete employee
GET    /api/employees/generate-id   # Generate employee ID
PUT    /api/employees/:id/reset-password # Reset password
```

### Attendance
```
POST   /api/attendance/mark         # Mark attendance (Employee)
GET    /api/attendance/today        # Today's status (Employee)
GET    /api/attendance/my-history   # My history (Employee)
GET    /api/attendance              # All attendance (Admin)
GET    /api/attendance/employee/:id # By employee (Admin)
DELETE /api/attendance/:id          # Delete record (Admin)
```

### Leave
```
POST   /api/leaves                  # Apply leave (Employee)
GET    /api/leaves/my-leaves        # My leaves (Employee)
DELETE /api/leaves/:id              # Cancel leave (Employee)
GET    /api/leaves                  # All leaves (Admin)
PUT    /api/leaves/:id/status       # Approve/Reject (Admin)
DELETE /api/leaves/:id/admin        # Delete leave (Admin)
```

### Dashboard
```
GET    /api/dashboard/employee      # Employee stats
GET    /api/dashboard/admin         # Admin stats
GET    /api/dashboard/monthly-report # Monthly report
```

---

## 🎨 Features in Detail

### GPS Attendance
- **Accuracy:** Uses HTML5 Geolocation API with high accuracy mode
- **Validation:** Prevents duplicate attendance for the same day
- **Data Stored:**
  - Latitude and Longitude
  - Accuracy in meters
  - Timestamp
  - Device information

### Leave System
- **Leave Types:**
  - **CL** - Casual Leave (12 days/year)
  - **SL** - Sick Leave (12 days/year)
  - **GL** - General Leave (10 days/year)

- **Validations:**
  - Cannot apply for past dates
  - Cannot exceed available balance
  - No overlapping applications
  - Automatic balance deduction on approval

### Security Features
- Password hashing with bcrypt
- JWT token-based authentication
- Protected routes
- Input validation
- XSS protection
- Rate limiting
- CORS configuration

---

## 🔧 Customization

### Change Leave Types
Edit `backend/models/User.js` to modify default leave balances:
```javascript
leaveBalance: {
  cl: { type: Number, default: 12 },  // Customize
  sl: { type: Number, default: 12 },  // Customize
  gl: { type: Number, default: 10 }   // Customize
}
```

### Modify Colors
Edit `frontend/tailwind.config.js`:
```javascript
colors: {
  primary: {
    600: '#0ea5e9', // Change primary color
    // ...
  }
}
```

### Add More Fields to Employee
1. Update `backend/models/User.js` schema
2. Update `backend/controllers/employeeController.js`
3. Update frontend forms in `AddEmployee.jsx` and `EditEmployee.jsx`

---

## 📦 Production Deployment

### Backend
```bash
cd backend
npm install --production
npm start
```

### Frontend
```bash
cd frontend
npm run build
# Deploy the 'dist' folder to your hosting service
```

### Environment Variables (Production)
- Update `MONGODB_URI` to production database
- Change `JWT_SECRET` to a strong random string
- Set `NODE_ENV=production`
- Configure CORS for your domain

---

## 🐛 Troubleshooting

### MongoDB Connection Error
```bash
# Check if MongoDB is running
mongod --version

# Start MongoDB service
# Windows: net start MongoDB
# Linux: sudo systemctl start mongod
```

### GPS Not Working
- Ensure HTTPS in production (GPS requires secure context)
- Check browser permissions
- Enable location services on device

### Port Already in Use
```bash
# Change port in .env file
PORT=5001  # Use different port
```

---

## 📄 License

MIT License - feel free to use this project for commercial or personal purposes.

---

## 👨‍💻 Support

For issues and questions:
- Create an issue on GitHub
- Email: support@gemsugars.com

---

## 🎯 Future Enhancements

- [ ] Email notifications for leave approvals
- [ ] SMS alerts for attendance reminders
- [ ] Geofencing for office location verification
- [ ] Biometric authentication
- [ ] Multi-language support
- [ ] Dark mode
- [ ] Mobile apps (React Native)
- [ ] Real-time notifications
- [ ] Shift management
- [ ] Overtime tracking
- [ ] Salary integration

---

## 🙏 Acknowledgments

Built with ❤️ for GEM SUGARS

**Technologies Used:**
- React.js
- Node.js
- Express.js
- MongoDB
- Tailwind CSS
- And many more amazing open-source libraries!

---

**© 2024 GEM SUGARS. All Rights Reserved.**
