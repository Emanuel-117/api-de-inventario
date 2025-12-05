// middlewares/validar-jwt.js
const jwt = require('jsonwebtoken');
require('dotenv').config();

const validarJWT = (req, res, next) => {
    // 1. Leer el token de la cabecera (Header: x-auth-token)
    const token = req.header('x-auth-token');

    if (!token) {
        return res.status(401).json({ message: 'Acceso denegado. Token no proporcionado.' });
    }

    try {
        // 2. Verificar el token usando la clave secreta
        const payload = jwt.verify(token, process.env.JWT_SECRET);

        // 3. Adjuntar el payload (info del usuario) al objeto request
        req.user = payload;

        // 4. Continuar al siguiente middleware o controlador de ruta
        next();

    } catch (e) {
        // Si la verificación falla (token expirado, inválido, etc.)
        console.log(e);
        res.status(401).json({ message: 'Token no válido.' });
    }
}

module.exports = { validarJWT };