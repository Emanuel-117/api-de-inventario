// middlewares/validar-rol.js

// 🔑 Middleware para restringir el acceso SÓLO a Administradores.
const validarRolAdmin = (req, res, next) => {
    // req.user viene del middleware validarJWT
    if (req.user.role !== 'Administrador') {
        return res.status(403).json({ message: 'Acceso denegado. Se requiere rol de Administrador.' });
    }
    next();
};

// 🔑 Middleware para permitir el acceso a Administradores O Docentes.
// (Usado típicamente para rutas de lectura, como visualizar inventario)
const validarRolAdminDocente = (req, res, next) => {
    const role = req.user.role;
    if (role !== 'Administrador' && role !== 'Docente') {
        return res.status(403).json({ message: 'Acceso denegado. Se requiere rol de Administrador o Docente.' });
    }
    next();
};

module.exports = { validarRolAdmin, validarRolAdminDocente };