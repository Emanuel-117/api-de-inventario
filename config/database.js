const mongoose = require('mongoose');
require('dotenv').config();

const mongoConnect = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Conexión a MongoDB exitosa');
    } catch (e) {
        console.error('Error al conectar con MongoDB:', e);
        throw new Error('Error al conectar con la base de datos');
    }
}

module.exports = { mongoConnect };