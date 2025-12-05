// routes/auth.js
const express = require('express');
const { check, validationResult } = require('express-validator');
const bcrypt = require('bcryptjs');
const User = require('../models/User'); // Importa el modelo de Usuario
const { generarJWT } = require('../helpers/generarJWT'); // Importa el helper de JWT

const router = express.Router();

/**
 * Servicio: /api/v1/auth/login
 * Descripción: Autentica al usuario y genera un token JWT.
 */
router.post('/login', [
    check('email', 'invalid.email').isEmail(),
    check('password', 'invalid.password').not().isEmpty(),
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ message: errors.array() });
        }

        const { email, password } = req.body;

        // 1. Verificar si el usuario existe
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'Credenciales inválidas' });
        }

        // 2. Comparar la contraseña ingresada con la encriptada (HASH)
        const isMatch = bcrypt.compareSync(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Credenciales inválidas' });
        }

        // 3. Generar el JWT
        const token = generarJWT(user);

        // 4. Devolver información del usuario y el token
        return res.json({
            user: {
                _id: user._id,
                name: user.name,
                role: user.role, // Rol incluido en la respuesta
                email: user.email,
            },
            access_token: token,
        });

    } catch (e) {
        console.log(e);
        return res.status(500).json({ message: 'Error interno del servidor' });
    }
});

module.exports = router;