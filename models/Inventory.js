const { Schema, model } = require('mongoose');

const InventorySchema = Schema({
    serial: {
        type: String,
        required: true,
        unique: true
    },
    model: {
        type: String,
        required: true,
        unique: true
    },
    description: {
        type: String,
        required: true
    },
    color: {
        type: String,
        required: true
    },
    purchaseDate: {
        type: Date,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    photo: {
        type: String
    },


    user: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    brand: {
        type: Schema.Types.ObjectId,
        ref: 'Brand',
        required: true
    },
    equipmentState: {
        type: Schema.Types.ObjectId,
        ref: 'EquipmentState',
        required: true
    },
    equipmentType: {
        type: Schema.Types.ObjectId,
        ref: 'EquipmentType',
        required: true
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

module.exports = model('Inventory', InventorySchema);