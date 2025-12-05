// routes/brand.js
const express = require('express');
const { check, validationResult } = require('express-validator');
const Brand = require('../models/Brand'); // Importa el modelo de Marca
const { validarJWT } = require('../middlewares/validar-jwt');
const { validarRolAdmin } = require('../middlewares/validar-rol');

const router = express.Router();

// --- POST: Crear Marca (Solo Admin) ---
router.post('/', [
    validarJWT,
    validarRolAdmin, // 🔑 Middleware para restringir a Administrador
    check('name', 'invalid.name').not().isEmpty(),
    check('state', 'invalid.state').isIn(['Active', 'Inactive']),
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ message: errors.array() });
        }

        const { name } = req.body;
        let brandExist = await Brand.findOne({ name });

        if (brandExist) {
            return res.status(400).send('Brand already exists');
        }

        let brand = new Brand(req.body);
        brand.createdAt = new Date();
        brand.updatedAt = new Date();

        brand = await brand.save();
        res.status(201).send(brand);

    } catch (e) {
        console.log(e);
        res.status(500).send('Error creating Brand');
    }
});

// --- GET: Listar Marcas (Solo Admin) ---
router.get('/', [validarJWT, validarRolAdmin], async (req, res) => {
    try {
        const brands = await Brand.find();
        res.send(brands);
    } catch (e) {
        console.log(e);
        res.status(500).send('Error listing Brands');
    }
});

// --- PUT: Actualizar Marca por ID (Solo Admin) ---
router.put('/:id', [
    validarJWT,
    validarRolAdmin,
    check('name', 'invalid.name').not().isEmpty(),
    check('state', 'invalid.state').isIn(['Active', 'Inactive']),
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ message: errors.array() });
        }

        let brand = await Brand.findById(req.params.id);

        if (!brand) {
            return res.status(404).send('Brand not found');
        }

        // Actualizar campos
        brand.name = req.body.name;
        brand.state = req.body.state;
        brand.updatedAt = new Date();

        brand = await brand.save();
        res.send(brand);

    } catch (e) {
        console.log(e);
        res.status(500).send('Error updating Brand');
    }
});

// --- DELETE: Eliminar Marca por ID (Solo Admin) ---
router.delete('/:id', [validarJWT, validarRolAdmin], async (req, res) => {
    try {
        const result = await Brand.findByIdAndDelete(req.params.id);

        if (!result) {
            return res.status(404).send('Brand not found');
        }

        res.status(204).send();

    } catch (e) {
        console.log(e);
        res.status(500).send('Error deleting Brand');
    }
});

module.exports = router;