import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';

dotenv.config();

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('📦 Connected to MongoDB');

    // Check if admin exists
    const adminExists = await User.findOne({ role: 'admin' });

    if (adminExists) {
      console.log('⚠️  Admin already exists!');
      process.exit(0);
    }

    // Create admin
    await User.create({
      employeeId: 'ADMIN001',
      name: 'Admin',
      email: process.env.ADMIN_EMAIL || 'admin@gemsugars.com',
      phone: '1234567890',
      password: process.env.ADMIN_PASSWORD || 'Admin@123',
      role: 'admin',
      status: 'active'
    });

    console.log('✅ Admin created successfully!');
    console.log('📧 Email:', process.env.ADMIN_EMAIL || 'admin@gemsugars.com');
    console.log('🔑 Password:', process.env.ADMIN_PASSWORD || 'Admin@123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
};

seedAdmin();
