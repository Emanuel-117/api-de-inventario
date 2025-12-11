const jwt = require('jsonwebtoken');
require('dotenv').config();

const validarJWT = (req, res, next) => {
    const token = req.header('x-auth-token');

    if (!token) {
        return res.status(401).json({ message: 'Acceso denegado. Token no proporcionado.' });
    }

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET);

        req.user = payload;

        next();

    } catch (e) {
        console.log(e);
        res.status(401).json({ message: 'Token no válido.' });
    }
}

module.exports = { validarJWT };