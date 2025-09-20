const mongoose = require('mongoose');
require('dotenv').config();

// Import models
const User = require('../models/User');
const Supplier = require('../models/Supplier');
const Product = require('../models/Product');

async function checkData() {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/product_supplier_db', {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('✅ Connected to MongoDB');

        // Check users
        const users = await User.find();
        console.log(`\n📊 Users in database: ${users.length}`);
        users.forEach(user => {
            console.log(`  - ${user.username} (${user.email})`);
        });

        // Check suppliers
        const suppliers = await Supplier.find();
        console.log(`\n📊 Suppliers in database: ${suppliers.length}`);
        suppliers.forEach(supplier => {
            console.log(`  - ${supplier.name} (${supplier.phone})`);
        });

        // Check products
        const products = await Product.find().populate('supplier');
        console.log(`\n📊 Products in database: ${products.length}`);
        products.forEach(product => {
            console.log(`  - ${product.name} ($${product.price}) - Supplier: ${product.supplier ? product.supplier.name : 'N/A'}`);
        });

        console.log('\n✅ Database check completed!');

    } catch (error) {
        console.error('❌ Error checking data:', error);
    } finally {
        await mongoose.connection.close();
        console.log('Database connection closed');
        process.exit(0);
    }
}

// Run the check
checkData();
