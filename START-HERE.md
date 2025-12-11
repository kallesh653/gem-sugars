# 🚀 START HERE - GEM SUGARS Attendance System

## ⚡ Quick Start (3 Steps)

### ✅ STEP 1: Make Sure MongoDB is Running

**Windows:**
```bash
net start MongoDB
```

**Mac/Linux:**
```bash
sudo systemctl start mongod
```

---

### ✅ STEP 2: Start Backend Server

Open **Command Prompt/Terminal #1**:

```bash
cd backend
npm install
npm run seed
npm run dev
```

**✓ Backend will run on:** `http://localhost:5005`

Wait until you see:
```
✅ MongoDB Connected
Server running on port 5005
```

---

### ✅ STEP 3: Start Frontend Server

Open **NEW Command Prompt/Terminal #2** (keep backend running):

```bash
cd frontend
npm install
npm run dev
```

**✓ Frontend will run on:** `http://localhost:3001`

Wait until you see:
```
Local: http://localhost:3001
```

---

## 🌐 Access Application

Open your browser: **http://localhost:3001**

### 🔐 Default Login Credentials

**Admin Login:**
- **Tab:** Click "Admin" tab
- **Email:** `admin@gemsugars.com`
- **Password:** `Admin@123`

**Employee Login:**
- **Tab:** Click "Employee" tab
- **Employee ID:** Create from admin panel first
- **Password:** `employee123` (default)

---

## 📋 What to Do After Login

### As Admin (First Time):

1. ✅ Click **"Employees"** in sidebar
2. ✅ Click **"Add Employee"** button
3. ✅ Fill the form:
   - Employee ID: Auto-generated (EMP001)
   - Name: Test Employee
   - Phone: 1234567890
   - Department: IT
   - Designation: Developer
   - Password: employee123
4. ✅ Click **"Create Employee"**
5. ✅ Now logout and login as this employee

### As Employee:

1. ✅ Go to **"Mark Attendance"**
2. ✅ Click **"Get Location"** (allow browser permission)
3. ✅ Review location accuracy
4. ✅ Click **"Mark Attendance"**
5. ✅ See success message!

---

## 🎯 Testing All Features

### Employee Features:
- ✅ Dashboard - View stats
- ✅ Mark Attendance - GPS location
- ✅ Attendance History - Past records
- ✅ Apply Leave - Submit leave request
- ✅ Leave History - Track applications
- ✅ Profile - Update info & change password

### Admin Features:
- ✅ Dashboard - Analytics & charts
- ✅ Employees - Add/Edit/Delete
- ✅ Attendance - View all records
- ✅ Leave Requests - Approve/Reject
- ✅ Reports - Generate monthly reports

---

## 🔧 Troubleshooting

### Problem: MongoDB Connection Error
**Solution:**
```bash
# Check if MongoDB is running
mongod --version

# Start MongoDB
# Windows: net start MongoDB
# Mac/Linux: sudo systemctl start mongod
```

### Problem: Port Already in Use
**Solution:** Ports are already configured:
- Backend: Port 5005
- Frontend: Port 3001

If still having issues, change ports in:
- `backend/.env` → Change PORT value
- `frontend/vite.config.js` → Change port value

### Problem: GPS Not Working
**Solution:**
- ✅ Allow location permission in browser
- ✅ Make sure location services are ON
- ✅ Use Chrome/Edge (best compatibility)
- ✅ Test on actual device (not VM)

### Problem: Dependencies Not Installing
**Solution:**
```bash
npm cache clean --force
npm install
```

---

## 📱 Mobile Testing

### Test on Your Phone:

1. Find your computer's local IP:
   ```bash
   # Windows
   ipconfig

   # Mac/Linux
   ifconfig
   ```

2. Update frontend `.env`:
   ```
   VITE_API_URL=http://YOUR-IP-ADDRESS:5005/api
   ```

3. Access from phone:
   ```
   http://YOUR-IP-ADDRESS:3001
   ```

---

## ✅ Success Checklist

Before you start testing, make sure:

- [ ] MongoDB is running
- [ ] Backend running on port 5005
- [ ] Frontend running on port 3001
- [ ] No error messages in terminals
- [ ] Browser shows login page
- [ ] Can login as admin
- [ ] Can create employee
- [ ] Can login as employee
- [ ] GPS location working
- [ ] Can mark attendance

---

## 🎨 UI Features You'll Love

✨ **Beautiful Mobile Design**
- Bottom navigation on mobile
- Touch-optimized buttons
- Smooth animations
- Fast and responsive

✨ **Dashboard Analytics**
- Real-time charts
- Color-coded status
- Quick action buttons
- Recent activity feed

✨ **GPS Attendance**
- Live location tracking
- Accuracy indicator
- One-click marking
- Instant confirmation

✨ **Leave Management**
- Easy application form
- Balance overview
- Approval workflow
- Status tracking

---

## 🚀 You're Ready!

The system is now fully set up and running!

**Ports:**
- Backend API: http://localhost:5005
- Frontend App: http://localhost:3001
- MongoDB: mongodb://localhost:27017

**Next Steps:**
1. Explore the beautiful UI
2. Test GPS attendance
3. Try leave management
4. Generate reports
5. Customize as needed!

---

## 📞 Need More Help?

- 📖 Check [README.md](./README.md) for detailed docs
- 📋 See [FEATURES.md](./FEATURES.md) for all features
- ⚡ Read [QUICKSTART.md](./QUICKSTART.md) for detailed setup

**Happy Testing! 🎉**
