const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
require('dotenv').config();

// Import models
const User = require('../models/User');
const Supplier = require('../models/Supplier');
const Product = require('../models/Product');

// Import sample data
const sampleData = require('../sampleData.json');

async function seedData() {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/product_supplier_db', {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('Connected to MongoDB');

        // Clear existing data
        await User.deleteMany({});
        await Supplier.deleteMany({});
        await Product.deleteMany({});
        console.log('Cleared existing data');

        // Seed users
        console.log('Seeding users...');
        for (const userData of sampleData.users) {
            const hashedPassword = await bcrypt.hash(userData.password, 10);
            const user = new User({
                username: userData.username,
                password: hashedPassword,
                email: userData.email,
                phone: userData.phone
            });
            await user.save();
            console.log(`Created user: ${userData.username}`);
        }

        // Seed suppliers
        console.log('Seeding suppliers...');
        const suppliers = [];
        for (const supplierData of sampleData.suppliers) {
            const supplier = new Supplier(supplierData);
            const savedSupplier = await supplier.save();
            suppliers.push(savedSupplier);
            console.log(`Created supplier: ${supplierData.name}`);
        }

        // Seed products
        console.log('Seeding products...');
        for (const productData of sampleData.products) {
            // Map supplierId to actual supplier ObjectId
            const supplierIndex = productData.supplierId - 1;
            if (suppliers[supplierIndex]) {
                const product = new Product({
                    name: productData.name,
                    price: productData.price,
                    quantity: productData.quantity,
                    supplier: suppliers[supplierIndex]._id
                });
                await product.save();
                console.log(`Created product: ${productData.name}`);
            }
        }

        console.log('✅ Data seeding completed successfully!');
        console.log(`Created ${sampleData.users.length} users`);
        console.log(`Created ${sampleData.suppliers.length} suppliers`);
        console.log(`Created ${sampleData.products.length} products`);

    } catch (error) {
        console.error('❌ Error seeding data:', error);
    } finally {
        await mongoose.connection.close();
        console.log('Database connection closed');
        process.exit(0);
    }
}

// Run the seeding function
seedData();
