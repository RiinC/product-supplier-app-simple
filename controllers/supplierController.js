const Supplier = require('../models/Supplier');

exports.list = async (req, res) => {
    try {
        const suppliers = await Supplier.find();
        res.render('suppliers/index', { suppliers });
    } catch (err) {
        console.error('Error fetching suppliers:', err);
        res.render('suppliers/index', { suppliers: [], error: 'Failed to load suppliers' });
    }
};

exports.getForm = (req, res) => {
    res.render('suppliers/form', { supplier: {} });
};

exports.create = async (req, res) => {
    try {
        console.log('Creating supplier with data:', req.body);
        const { name, address, phone } = req.body;

        // Validation
        if (!name || !address || !phone) {
            console.log('Validation failed: Missing required fields');
            return res.render('suppliers/form', {
                supplier: req.body,
                error: 'All fields are required'
            });
        }

        console.log('Creating supplier...');
        await Supplier.create(req.body);
        console.log('Supplier created successfully, redirecting...');
        res.redirect('/suppliers');
    } catch (err) {
        console.error('Error creating supplier:', err);
        res.render('suppliers/form', {
            supplier: req.body,
            error: 'Failed to create supplier: ' + err.message
        });
    }
};

exports.editForm = async (req, res) => {
    try {
        const supplier = await Supplier.findById(req.params.id);
        if (!supplier) {
            return res.redirect('/suppliers');
        }
        res.render('suppliers/form', { supplier });
    } catch (err) {
        console.error('Error fetching supplier for edit:', err);
        res.redirect('/suppliers');
    }
};

exports.update = async (req, res) => {
    try {
        const { name, address, phone } = req.body;

        // Validation
        if (!name || !address || !phone) {
            const supplier = await Supplier.findById(req.params.id);
            return res.render('suppliers/form', {
                supplier: { ...supplier.toObject(), ...req.body },
                error: 'All fields are required'
            });
        }

        await Supplier.findByIdAndUpdate(req.params.id, req.body);
        res.redirect('/suppliers');
    } catch (err) {
        console.error('Error updating supplier:', err);
        res.redirect('/suppliers');
    }
};

exports.delete = async (req, res) => {
    try {
        await Supplier.findByIdAndDelete(req.params.id);
        res.redirect('/suppliers');
    } catch (err) {
        console.error('Error deleting supplier:', err);
        res.redirect('/suppliers');
    }
};
