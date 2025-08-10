const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const dotenv = require('dotenv');

dotenv.config();

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/erp_management';
    await mongoose.connect(mongoURI, { 
      useNewUrlParser: true,
      useUnifiedTopology: true 
    });
    console.log('✅ MongoDB Connected');
  } catch (error) {
    console.error('MongoDB connection failed:', error);
    process.exit(1);
  }
};

const createUser = async () => {
  try {
    await connectDB();
    
    // Check if user already exists
    const existingUser = await User.findOne({ email: 'dinesh@example.com' });
    if (existingUser) {
      console.log('User already exists');
      process.exit(0);
    }
    
    // Create new user
    const hash = await bcrypt.hash('dinesh', 10);
    const user = await User.create({ 
      name: 'Dinesh', 
      email: 'dinesh@example.com', 
      password: hash, 
      role: 'admin' 
    });
    
    console.log('✅ User created successfully:', user.email);
    process.exit(0);
  } catch (error) {
    console.error('Error creating user:', error);
    process.exit(1);
  }
};

createUser();