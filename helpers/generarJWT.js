const jwt = require('jsonwebtoken');
require('dotenv').config();

const generarJWT = (user) => {
    const payload = {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
    };

    const token = jwt.sign(
        payload,
        process.env.JWT_SECRET,
        { expiresIn: '1h' } // Token expira en 1 hora
    );

    return token;
};

module.exports = { generarJWT };