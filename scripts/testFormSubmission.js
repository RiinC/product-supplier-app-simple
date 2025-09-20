const mongoose = require('mongoose');
require('dotenv').config();

// Import models
const Product = require('../models/Product');
const Supplier = require('../models/Supplier');

async function testFormSubmission() {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/product_supplier_db', {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('✅ Connected to MongoDB');

        // Test product creation
        console.log('\n🧪 Testing product creation...');
        const testProduct = {
            name: 'Test Product',
            price: 99.99,
            quantity: 10,
            supplier: new mongoose.Types.ObjectId() // Use a dummy ObjectId for testing
        };

        try {
            const product = await Product.create(testProduct);
            console.log('✅ Product created successfully:', product.name);
            await Product.findByIdAndDelete(product._id);
            console.log('✅ Test product cleaned up');
        } catch (err) {
            console.log('❌ Product creation failed:', err.message);
        }

        // Test supplier creation
        console.log('\n🧪 Testing supplier creation...');
        const testSupplier = {
            name: 'Test Supplier',
            address: '123 Test Street',
            phone: '+1-555-123-4567'
        };

        try {
            const supplier = await Supplier.create(testSupplier);
            console.log('✅ Supplier created successfully:', supplier.name);
            await Supplier.findByIdAndDelete(supplier._id);
            console.log('✅ Test supplier cleaned up');
        } catch (err) {
            console.log('❌ Supplier creation failed:', err.message);
        }

        console.log('\n✅ Form submission tests completed!');

    } catch (error) {
        console.error('❌ Test failed:', error);
    } finally {
        await mongoose.connection.close();
        console.log('Database connection closed');
        process.exit(0);
    }
}

// Run the test
testFormSubmission();
