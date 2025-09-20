const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
require('dotenv').config();

// Import models
const User = require('../models/User');

async function testRegistration() {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/product_supplier_db', {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('✅ Connected to MongoDB');

        // Test user data
        const testUser = {
            username: 'testuser',
            password: 'testpass123',
            email: 'test@example.com',
            phone: '+1-555-123-4567'
        };

        console.log('Testing user registration...');

        // Check if user already exists
        const existingUser = await User.findOne({ $or: [{ username: testUser.username }, { email: testUser.email }] });
        if (existingUser) {
            console.log('❌ User already exists:', existingUser.username);
            return;
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(testUser.password, 10);
        console.log('✅ Password hashed successfully');

        // Create user
        const user = new User({
            username: testUser.username,
            password: hashedPassword,
            email: testUser.email,
            phone: testUser.phone
        });

        await user.save();
        console.log('✅ User created successfully:', user.username);

        // Test login
        const foundUser = await User.findOne({ username: testUser.username });
        if (foundUser) {
            const passwordMatch = await bcrypt.compare(testUser.password, foundUser.password);
            console.log('✅ Login test:', passwordMatch ? 'PASSED' : 'FAILED');
        }

    } catch (error) {
        console.error('❌ Registration test failed:', error);
        console.error('Error details:', error.message);
        if (error.name === 'ValidationError') {
            console.error('Validation errors:', error.errors);
        }
    } finally {
        await mongoose.connection.close();
        console.log('Database connection closed');
        process.exit(0);
    }
}

// Run the test
testRegistration();
