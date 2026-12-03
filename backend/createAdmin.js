// createAdmin.js
const dns = require('dns');
try {
  dns.setServers(['8.8.8.8', '1.1.1.1']);
} catch (e) {}

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const Admin = require('./models/Admin');

const createAdmin = async () => {
  try {
    const MONGO_URI =
      process.env.MONGO_URI ||
      "mongodb+srv://harrines0920:Rw8z5e00Iwug8OfK@cluster3.n2wws.mongodb.net/cb?retryWrites=true&w=majority&appName=Cluster3";
    await mongoose.connect(MONGO_URI);
    console.log('✅ MongoDB Connected');

    const existingAdmin = await Admin.findOne({ email: 'admin@campuseats.com' });
    if (existingAdmin) {
      const hashedPassword = await bcrypt.hash('admin123', 10);
      existingAdmin.password = hashedPassword;
      existingAdmin.role = existingAdmin.role || 'admin';
      existingAdmin.name = existingAdmin.name || 'CampusEats Admin';
      await existingAdmin.save();
      console.log('✅ Existing admin found. Password successfully re-hashed to bcrypt (admin123)');
      await mongoose.disconnect();
      process.exit(0);
    }

    const hashedPassword = await bcrypt.hash('admin123', 10);

    const admin = new Admin({
      email: 'admin@campuseats.com',
      password: hashedPassword,
      name: 'CampusEats Admin',
    });

    await admin.save();
    console.log('✅ Admin created successfully (admin@campuseats.com / admin123)');
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('❌ Error creating admin:', err.message);
    process.exit(1);
  }
};

createAdmin();
