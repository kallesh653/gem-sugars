# 🚀 Quick Start Guide - GEM SUGARS Attendance System

Follow these simple steps to get the application running on your local machine.

## Prerequisites
✅ Node.js installed (v18+)
✅ MongoDB installed and running
✅ Terminal/Command Prompt access

---

## Step-by-Step Setup

### 1️⃣ Backend Setup

Open terminal and navigate to backend folder:

```bash
cd backend
```

Install dependencies:
```bash
npm install
```

Seed admin user:
```bash
node scripts/seedAdmin.js
```

Start backend server:
```bash
npm run dev
```

✅ Backend should now be running on http://localhost:5000

---

### 2️⃣ Frontend Setup

Open a **NEW terminal** (keep backend running) and navigate to frontend folder:

```bash
cd frontend
```

Install dependencies:
```bash
npm install
```

Start frontend development server:
```bash
npm run dev
```

✅ Frontend should now be running on http://localhost:3000

---

## 3️⃣ Access the Application

Open your browser and go to: **http://localhost:3000**

### Login as Admin:
- **Email:** admin@gemsugars.com
- **Password:** Admin@123

### First Steps as Admin:
1. Click **"Employees"** in the sidebar
2. Click **"Add Employee"** button
3. Fill in employee details (Employee ID is auto-generated)
4. Default password will be: **employee123**
5. Save the employee

### Login as Employee:
1. Logout from admin account
2. Click **"Employee"** tab on login page
3. **Employee ID:** (The ID you just created, e.g., EMP001)
4. **Password:** employee123
5. Navigate to **"Mark Attendance"**
6. Click **"Get Location"** (allow browser permission)
7. Click **"Mark Attendance"**

---

## ✅ Verification Checklist

- [ ] Backend running on port 5000
- [ ] Frontend running on port 3000
- [ ] MongoDB service is running
- [ ] Admin login works
- [ ] Can create employees
- [ ] Employee login works
- [ ] GPS attendance works
- [ ] Leave application works

---

## 🆘 Common Issues

### MongoDB Connection Error
**Solution:** Make sure MongoDB is running
```bash
# Windows
net start MongoDB

# macOS/Linux
sudo systemctl start mongod
```

### Port Already in Use
**Solution:** Change port in backend/.env
```
PORT=5001
```

### GPS Not Working
**Solution:**
- Allow location permission in browser
- Make sure you're testing in a secure context (localhost is fine)
- Check if location services are enabled on your device

### Cannot Install Dependencies
**Solution:** Clear npm cache and try again
```bash
npm cache clean --force
npm install
```

---

## 📱 Test Features

### As Admin:
✅ Create employees
✅ View attendance dashboard
✅ Approve/reject leave requests
✅ Generate reports
✅ Edit employee details

### As Employee:
✅ Mark GPS attendance
✅ View attendance history
✅ Apply for leave
✅ Check leave balance
✅ Update profile

---

## 🎉 You're All Set!

The application is now fully functional. Explore all the features!

### Next Steps:
1. Create multiple test employees
2. Mark attendance for different employees
3. Test leave application and approval workflow
4. Generate monthly reports
5. Customize the system as per your needs

---

## 📞 Need Help?

Refer to the main [README.md](./README.md) for detailed documentation.

**Happy Coding! 🚀**
