// models/User.js
const { Schema, model } = require('mongoose');

const UserSchema = Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true // Asegura que no haya emails duplicados
    },
    password: { // Campo para guardar el hash de la contraseña
        type: String,
        required: true
    },
    state: {
        type: String,
        required: true,
        enum: ['Active', 'Inactive'] // Estados permitidos
    },
    role: {
        type: String,
        required: true,
        enum: ['Administrador', 'Docente'] // Roles definidos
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

module.exports = model('User', UserSchema);