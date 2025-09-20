const mongoose = require('mongoose');

const supplierSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        minlength: 1,
        maxlength: 100
    },
    address: {
        type: String,
        required: true,
        minlength: 1,
        maxlength: 200
    },
    phone: {
        type: String,
        required: true,
        match: [/^[0-9+\-\s()]+$/, 'Please enter a valid phone number']
    }
});

module.exports = mongoose.model('Supplier', supplierSchema);
