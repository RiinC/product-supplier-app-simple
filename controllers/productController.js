const Product = require('../models/Product');
const Supplier = require('../models/Supplier');

exports.list = async (req, res) => {
    try {
        const products = await Product.find().populate('supplier');
        res.render('products/index', { products });
    } catch (err) {
        console.error('Error fetching products:', err);
        res.render('products/index', { products: [], error: 'Failed to load products' });
    }
};

exports.getForm = async (req, res) => {
    try {
        const suppliers = await Supplier.find();
        res.render('products/form', { product: {}, suppliers });
    } catch (err) {
        console.error('Error fetching suppliers:', err);
        res.render('products/form', { product: {}, suppliers: [], error: 'Failed to load suppliers' });
    }
};

exports.create = async (req, res) => {
    try {
        console.log('Creating product with data:', req.body);
        const { name, price, quantity, supplier } = req.body;

        // Validation
        if (!name || !price || !quantity || !supplier) {
            console.log('Validation failed: Missing required fields');
            const suppliers = await Supplier.find();
            return res.render('products/form', {
                product: req.body,
                suppliers,
                error: 'All fields are required'
            });
        }

        if (price <= 0 || quantity < 0) {
            console.log('Validation failed: Invalid price or quantity');
            const suppliers = await Supplier.find();
            return res.render('products/form', {
                product: req.body,
                suppliers,
                error: 'Price must be positive and quantity must be non-negative'
            });
        }

        console.log('Creating product...');
        await Product.create(req.body);
        console.log('Product created successfully, redirecting...');
        res.redirect('/products');
    } catch (err) {
        console.error('Error creating product:', err);
        const suppliers = await Supplier.find();
        res.render('products/form', {
            product: req.body,
            suppliers,
            error: 'Failed to create product: ' + err.message
        });
    }
};

exports.editForm = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.redirect('/products');
        }
        const suppliers = await Supplier.find();
        res.render('products/form', { product, suppliers });
    } catch (err) {
        console.error('Error fetching product for edit:', err);
        res.redirect('/products');
    }
};

exports.update = async (req, res) => {
    try {
        const { name, price, quantity, supplier } = req.body;

        // Validation
        if (!name || !price || !quantity || !supplier) {
            const product = await Product.findById(req.params.id);
            const suppliers = await Supplier.find();
            return res.render('products/form', {
                product: { ...product.toObject(), ...req.body },
                suppliers,
                error: 'All fields are required'
            });
        }

        if (price <= 0 || quantity < 0) {
            const product = await Product.findById(req.params.id);
            const suppliers = await Supplier.find();
            return res.render('products/form', {
                product: { ...product.toObject(), ...req.body },
                suppliers,
                error: 'Price must be positive and quantity must be non-negative'
            });
        }

        await Product.findByIdAndUpdate(req.params.id, req.body);
        res.redirect('/products');
    } catch (err) {
        console.error('Error updating product:', err);
        res.redirect('/products');
    }
};

exports.delete = async (req, res) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        res.redirect('/products');
    } catch (err) {
        console.error('Error deleting product:', err);
        res.redirect('/products');
    }
};
