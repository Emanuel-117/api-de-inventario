// helpers/generarJWT.js
const jwt = require('jsonwebtoken');
require('dotenv').config();

const generarJWT = (user) => {
    // Payload (datos a incluir en el token)
    const payload = {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role, // 🔑 Rol necesario para las verificaciones de permiso
    };

    // Firmar el token con la clave secreta y una duración (ej: 1 hora)
    const token = jwt.sign(
        payload,
        process.env.JWT_SECRET,
        { expiresIn: '1h' } // Token expira en 1 hora
    );

    return token;
};

module.exports = { generarJWT };