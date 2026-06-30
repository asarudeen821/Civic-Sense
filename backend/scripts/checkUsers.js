const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const checkAndCreateUsers = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    const User = mongoose.connection.db.collection('users');

    // Check existing users
    const users = await User.find({}).toArray();
    console.log('\n📋 Existing users:');
    users.forEach(user => {
      console.log(`- ${user.email} (${user.role})`);
    });

    // Create test users if they don't exist
    const testUsers = [
      { email: 'arifbasha@gmail.com', name: 'Arif Basha', role: 'authority', password: 'password123' },
      { email: 'arronrashith@gmail.com', name: 'Arron Rashith', role: 'authority', password: 'password123' },
      { email: 'admin@civic.com', name: 'Admin User', role: 'admin', password: 'admin123' },
      { email: 'user@civic.com', name: 'Test User', role: 'citizen', password: 'user123' }
    ];

    for (const testUser of testUsers) {
      const exists = await User.findOne({ email: testUser.email });
      if (!exists) {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(testUser.password, salt);
        
        await User.insertOne({
          name: testUser.name,
          email: testUser.email,
          password: hashedPassword,
          role: testUser.role,
          phone: '',
          avatar: 'default-avatar.png',
          isVerified: false,
          issuesReported: [],
          notificationPreferences: { email: true, push: true },
          createdAt: new Date()
        });
        console.log(`✅ Created user: ${testUser.email} (password: ${testUser.password})`);
      } else {
        console.log(`ℹ️  User exists: ${testUser.email}`);
      }
    }

    console.log('\n✅ User check completed');
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
};

checkAndCreateUsers();
