/*// Script para crear el primer usuario administrador
// Ejecutar con: node crear-usuario-inicial.js

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Importar el modelo de Usuario
const User = require('./models/User');

// Conectar a MongoDB
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('✅ Conectado a MongoDB');
        crearUsuarioInicial();
    })
    .catch(err => {
        console.error('❌ Error al conectar a MongoDB:', err);
        process.exit(1);
    });

async function crearUsuarioInicial() {
    try {
        // Verificar si ya existe un usuario admin
        const existeAdmin = await User.findOne({ email: 'admin@example.com' });

        if (existeAdmin) {
            console.log('⚠️  Ya existe un usuario con email admin@example.com');
            console.log('Usuario existente:', {
                name: existeAdmin.name,
                email: existeAdmin.email,
                role: existeAdmin.role
            });
            process.exit(0);
        }

        // Crear nuevo usuario administrador
        const salt = bcrypt.genSaltSync(10);
        const hashedPassword = bcrypt.hashSync('admin123', salt);

        const nuevoAdmin = new User({
            name: 'Admin User',
            email: 'admin@example.com',
            password: hashedPassword,
            state: 'Active',
            role: 'Administrador',
            createdAt: new Date(),
            updatedAt: new Date()
        });

        await nuevoAdmin.save();

        console.log('✅ Usuario administrador creado exitosamente!');
        console.log('📧 Email: admin@example.com');
        console.log('🔑 Password: admin123');
        console.log('👤 Rol: Administrador');
        console.log('\n🚀 Ahora puedes hacer login en Postman con estas credenciales');

        process.exit(0);

    } catch (error) {
        console.error('❌ Error al crear usuario:', error);
        process.exit(1);
    }
}*/
