const mongoose = require('mongoose');
require('dotenv').config();

const migrateStaffToAuthority = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    const result = await mongoose.connection.db.collection('users').updateMany(
      { role: 'staff' },
      { $set: { role: 'authority' } }
    );

    console.log(`✅ Updated ${result.modifiedCount} users from 'staff' to 'authority'`);
    
    await mongoose.connection.close();
    console.log('Migration completed');
    process.exit(0);
  } catch (error) {
    console.error('❌ Migration failed:', error);
    process.exit(1);
  }
};

migrateStaffToAuthority();
