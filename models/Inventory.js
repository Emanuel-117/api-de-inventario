// models/Inventory.js
const { Schema, model } = require('mongoose');

const InventorySchema = Schema({
    serial: {
        type: String,
        required: true,
        unique: true // Requerimiento: campo único
    },
    model: {
        type: String,
        required: true,
        unique: true // Requerimiento: campo único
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
    }, // URL de la foto (opcional, pero útil)

    // 🔑 REFERENCIAS A OTROS MODELOS (RELACIONES)
    user: {
        type: Schema.Types.ObjectId,
        ref: 'User', // Referencia al modelo User
        required: true
    },
    brand: {
        type: Schema.Types.ObjectId,
        ref: 'Brand', // Referencia al modelo Brand
        required: true
    },
    equipmentState: {
        type: Schema.Types.ObjectId,
        ref: 'EquipmentState', // Referencia al modelo EquipmentState
        required: true
    },
    equipmentType: {
        type: Schema.Types.ObjectId,
        ref: 'EquipmentType', // Referencia al modelo EquipmentType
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