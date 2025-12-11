const validarRolAdmin = (req, res, next) => {
    if (req.user.role !== 'Administrador') {
        return res.status(403).json({ message: 'Acceso denegado. Se requiere rol de Administrador.' });
    }
    next();
};

const validarRolAdminDocente = (req, res, next) => {
    const role = req.user.role;
    if (role !== 'Administrador' && role !== 'Docente') {
        return res.status(403).json({ message: 'Acceso denegado. Se requiere rol de Administrador o Docente.' });
    }
    next();
};

module.exports = { validarRolAdmin, validarRolAdminDocente };