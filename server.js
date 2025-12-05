// server.js
const express = require('express');
const dotenv = require('dotenv');
const { mongoConnect } = require('./config/database');

dotenv.config(); // Carga las variables del .env
mongoConnect(); // Conecta a la base de datos

const app = express();
const port = process.env.PORT || 3000;

// Middlewares
app.use(express.json());

// Definición de Rutas (Endpoints)
app.use('/api/v1/auth', require('./routes/auth'));
app.use('/api/v1/users', require('./routes/user'));
app.use('/api/v1/equipment-types', require('./routes/equipmentType'));
app.use('/api/v1/equipment-states', require('./routes/equipmentState'));
app.use('/api/v1/brands', require('./routes/brand'));
app.use('/api/v1/inventory', require('./routes/inventory'));

app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
});