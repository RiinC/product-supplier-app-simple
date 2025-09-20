const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Supplier = require('../models/Supplier');
const Product = require('../models/Product');
const bcrypt = require('bcrypt');

// Admin dashboard
router.get('/', async (req, res) => {
    try {
        const userCount = await User.countDocuments();
        const supplierCount = await Supplier.countDocuments();
        const productCount = await Product.countDocuments();

        res.render('admin/dashboard', {
            title: 'Admin Dashboard',
            stats: {
                users: userCount,
                suppliers: supplierCount,
                products: productCount
            }
        });
    } catch (err) {
        console.error('Admin dashboard error:', err);
        res.render('error', { error: 'Failed to load admin dashboard' });
    }
});

// Seed data endpoint
router.post('/seed', async (req, res) => {
    try {
        const sampleData = require('../sampleData.json');

        // Clear existing data
        await User.deleteMany({});
        await Supplier.deleteMany({});
        await Product.deleteMany({});

        // Seed users
        for (const userData of sampleData.users) {
            const hashedPassword = await bcrypt.hash(userData.password, 10);
            const user = new User({
                username: userData.username,
                password: hashedPassword,
                email: userData.email,
                phone: userData.phone
            });
            await user.save();
        }

        // Seed suppliers
        const suppliers = [];
        for (const supplierData of sampleData.suppliers) {
            const supplier = new Supplier(supplierData);
            const savedSupplier = await supplier.save();
            suppliers.push(savedSupplier);
        }

        // Seed products
        for (const productData of sampleData.products) {
            const supplierIndex = productData.supplierId - 1;
            if (suppliers[supplierIndex]) {
                const product = new Product({
                    name: productData.name,
                    price: productData.price,
                    quantity: productData.quantity,
                    supplier: suppliers[supplierIndex]._id
                });
                await product.save();
            }
        }

        res.json({ success: true, message: 'Sample data seeded successfully!' });
    } catch (err) {
        console.error('Seed data error:', err);
        res.json({ success: false, message: 'Failed to seed data: ' + err.message });
    }
});

// Clear data endpoint
router.post('/clear', async (req, res) => {
    try {
        await User.deleteMany({});
        await Supplier.deleteMany({});
        await Product.deleteMany({});

        res.json({ success: true, message: 'All data cleared successfully!' });
    } catch (err) {
        console.error('Clear data error:', err);
        res.json({ success: false, message: 'Failed to clear data: ' + err.message });
    }
});

module.exports = router;
