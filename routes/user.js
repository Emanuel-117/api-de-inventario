// routes/user.js
const express = require('express');
const { check, validationResult } = require('express-validator');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const { validarJWT } = require('../middlewares/validar-jwt');
const { validarRolAdmin } = require('../middlewares/validar-rol');

const router = express.Router();

// --- POST: Crear Usuario (Solo Admin) ---
router.post('/', [
    validarJWT,
    validarRolAdmin, // 🔑 Solo Administrador puede crear
    check('name', 'invalid.name').not().isEmpty(),
    check('email', 'invalid.email').isEmail(),
    check('password', 'invalid.password').not().isEmpty(), // 🚨 Campo Requerido
    check('role', 'invalid.role').isIn(['Administrador', 'Docente']), // 🚨 Campo Requerido
    check('state', 'invalid.state').isIn(['Active', 'Inactive']),
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ message: errors.array() });
        }

        const { name, email, password, role, state } = req.body;

        let userExist = await User.findOne({ email });
        if (userExist) {
            return res.status(400).send('Exist email');
        }

        let user = new User();
        user.name = name;
        user.email = email;
        user.state = state;
        user.role = role;

        // 🚨 ENCRIPTAR LA CONTRASEÑA
        const salt = bcrypt.genSaltSync();
        user.password = bcrypt.hashSync(password, salt);

        user.createdAt = new Date();
        user.updatedAt = new Date();

        user = await user.save();
        // Omitir la contraseña en la respuesta
        user.password = undefined;
        res.status(201).send(user);

    } catch (error) {
        console.log(error);
        res.status(500).send('Error creating user');
    }
});

// --- GET: Listar Usuarios (Solo Admin) ---
router.get('/', [validarJWT, validarRolAdmin], async (req, res) => {
    try {
        // Excluir el campo 'password'
        const users = await User.find().select('-password');
        res.send(users);
    } catch (e) {
        console.log(e);
        res.status(500).send('Error listing users');
    }
});

// --- PUT: Actualizar Usuario por ID (Solo Admin) ---
router.put('/:id', [
    validarJWT,
    validarRolAdmin,
    check('name', 'invalid.name').optional().not().isEmpty(),
    check('state', 'invalid.state').optional().isIn(['Active', 'Inactive']),
    check('role', 'invalid.role').optional().isIn(['Administrador', 'Docente']),
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ message: errors.array() });
        }

        let user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).send('User not found');
        }

        // No permitir cambiar el email de forma simple para evitar conflictos de unique
        // Si se envía password, encriptarla antes de guardar
        if (req.body.password) {
            const salt = bcrypt.genSaltSync();
            user.password = bcrypt.hashSync(req.body.password, salt);
        }

        user.name = req.body.name || user.name;
        user.state = req.body.state || user.state;
        user.role = req.body.role || user.role;
        user.updatedAt = new Date();

        user = await user.save();
        // Omitir la contraseña en la respuesta
        user.password = undefined;
        res.send(user);

    } catch (e) {
        console.log(e);
        res.status(500).send('Error updating user');
    }
});

module.exports = router;