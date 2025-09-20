const User = require('../models/User');
const bcrypt = require('bcrypt');

exports.getRegister = (req, res) => {
    res.render('register');
};

exports.postRegister = async (req, res) => {
    const { username, password, email, phone } = req.body;

    console.log('Registration attempt:', { username, email, phone });

    try {
        // Validation
        if (!username || !password || !email || !phone) {
            console.log('Validation failed: Missing required fields');
            return res.render('register', { error: 'All fields are required' });
        }

        if (password.length < 6) {
            console.log('Validation failed: Password too short');
            return res.render('register', { error: 'Password must be at least 6 characters long' });
        }

        // Basic email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            console.log('Validation failed: Invalid email format');
            return res.render('register', { error: 'Please enter a valid email address' });
        }

        console.log('Checking for existing user...');
        const existingUser = await User.findOne({ $or: [{ username }, { email }] });
        if (existingUser) {
            console.log('Registration failed: User already exists');
            return res.render('register', { error: 'Username or email already exists' });
        }

        console.log('Creating new user...');
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = new User({ username, password: hashedPassword, email, phone });
        await user.save();
        console.log('User created successfully:', username);
        res.redirect('/auth/login');
    } catch (err) {
        console.error('Registration error:', err);
        if (err.name === 'ValidationError') {
            console.error('Validation errors:', err.errors);
            return res.render('register', { error: 'Validation failed: ' + Object.values(err.errors).map(e => e.message).join(', ') });
        }
        res.render('register', { error: 'Registration failed: ' + err.message });
    }
};

exports.getLogin = (req, res) => {
    res.render('login');
};

exports.postLogin = async (req, res) => {
    const { username, password } = req.body;
    try {
        if (!username || !password) {
            return res.render('login', { error: 'Username and password are required' });
        }

        const user = await User.findOne({ username });
        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.render('login', { error: 'Invalid credentials' });
        }
        req.session.user = user;
        res.redirect('/');
    } catch (err) {
        console.error('Login error:', err);
        res.render('login', { error: 'Login failed' });
    }
};

exports.getForgot = (req, res) => {
    res.render('forgot');
};

exports.postForgot = async (req, res) => {
    const { username, email, newPassword } = req.body;
    try {
        if (!username || !email || !newPassword) {
            return res.render('forgot', { error: 'All fields are required' });
        }

        if (newPassword.length < 6) {
            return res.render('forgot', { error: 'New password must be at least 6 characters long' });
        }

        const user = await User.findOne({ username, email });
        if (!user) {
            return res.render('forgot', { error: 'User not found with provided username and email' });
        }

        user.password = await bcrypt.hash(newPassword, 10);
        await user.save();
        res.redirect('/auth/login');
    } catch (err) {
        console.error('Password reset error:', err);
        res.render('forgot', { error: 'Password reset failed' });
    }
};

exports.logout = (req, res) => {
    req.session.destroy(() => {
        res.redirect('/auth/login');
    });
};
