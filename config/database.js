// config/database.js
const mongoose = require('mongoose');
require('dotenv').config(); // Asegura que las variables de entorno estén cargadas

const mongoConnect = async () => {
    try {
        // Conexión a la URI especificada en .env
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Conexión a MongoDB exitosa');
    } catch (e) {
        console.error('Error al conectar con MongoDB:', e);
        // Lanza un error para detener la aplicación si la conexión falla
        throw new Error('Error al conectar con la base de datos');
    }
}

module.exports = { mongoConnect };