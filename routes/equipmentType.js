// routes/equipmentType.js
const express = require('express');
const { check, validationResult } = require('express-validator');
const EquipmentType = require('../models/EquipmentType');
const { validarJWT } = require('../middlewares/validar-jwt');
const { validarRolAdmin } = require('../middlewares/validar-rol');

const router = express.Router();

// --- POST: Crear Tipo de Equipo (Solo Admin) ---
router.post('/', [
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

        const { name } = req.body;
        let typeExist = await EquipmentType.findOne({ name });

        if (typeExist) {
            return res.status(400).send('Equipment Type already exists');
        }

        let equipmentType = new EquipmentType(req.body);
        equipmentType.createdAt = new Date();
        equipmentType.updatedAt = new Date();

        equipmentType = await equipmentType.save();
        res.status(201).send(equipmentType);

    } catch (e) {
        console.log(e);
        res.status(500).send('Error creating Equipment Type');
    }
});

// --- GET: Listar Tipos de Equipo (Solo Admin) ---
router.get('/', [validarJWT, validarRolAdmin], async (req, res) => {
    try {
        const equipmentTypes = await EquipmentType.find();
        res.send(equipmentTypes);
    } catch (e) {
        console.log(e);
        res.status(500).send('Error listing Equipment Types');
    }
});

// --- PUT: Actualizar Tipo de Equipo por ID (Solo Admin) ---
router.put('/:id', [
    validarJWT,
    validarRolAdmin,
    check('name', 'invalid.name').optional().not().isEmpty(),
    check('state', 'invalid.state').optional().isIn(['Active', 'Inactive']),
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ message: errors.array() });
        }

        let equipmentType = await EquipmentType.findById(req.params.id);

        if (!equipmentType) {
            return res.status(404).send('Equipment Type not found');
        }

        equipmentType.name = req.body.name || equipmentType.name;
        equipmentType.state = req.body.state || equipmentType.state;
        equipmentType.updatedAt = new Date();

        equipmentType = await equipmentType.save();
        res.send(equipmentType);

    } catch (e) {
        console.log(e);
        res.status(500).send('Error updating Equipment Type');
    }
});

module.exports = router;