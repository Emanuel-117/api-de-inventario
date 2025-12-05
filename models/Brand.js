// models/Brand.js
const { Schema, model } = require('mongoose');

const BrandSchema = Schema({
    name: {
        type: String,
        required: true,
        unique: true
    },
    state: {
        type: String,
        required: true,
        enum: ['Active', 'Inactive']
    },
    createdAt: {
        type: Date,
        required: true
    },
    updatedAt: {
        type: Date,
        required: true
    }
});

module.exports = model('Brand', BrandSchema);