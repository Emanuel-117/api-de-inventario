// routes/equipmentState.js
const express = require('express');
const { check, validationResult } = require('express-validator');
const EquipmentState = require('../models/EquipmentState'); // Importa el modelo
const { validarJWT } = require('../middlewares/validar-jwt');
const { validarRolAdmin } = require('../middlewares/validar-rol');

const router = express.Router();

// --- POST: Crear Estado de Equipo (Solo Admin) ---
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
        let stateExist = await EquipmentState.findOne({ name });

        if (stateExist) {
            return res.status(400).send('Equipment State already exists');
        }

        let equipmentState = new EquipmentState(req.body);
        equipmentState.createdAt = new Date();
        equipmentState.updatedAt = new Date();

        equipmentState = await equipmentState.save();
        res.status(201).send(equipmentState);

    } catch (e) {
        console.log(e);
        res.status(500).send('Error creating Equipment State');
    }
});

// --- GET: Listar Estados de Equipo (Solo Admin) ---
router.get('/', [validarJWT, validarRolAdmin], async (req, res) => {
    try {
        const equipmentStates = await EquipmentState.find();
        res.send(equipmentStates);
    } catch (e) {
        console.log(e);
        res.status(500).send('Error listing Equipment States');
    }
});

// --- PUT: Actualizar Estado de Equipo por ID (Solo Admin) ---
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

        let equipmentState = await EquipmentState.findById(req.params.id);

        if (!equipmentState) {
            return res.status(404).send('Equipment State not found');
        }

        // Actualizar campos
        equipmentState.name = req.body.name;
        equipmentState.state = req.body.state;
        equipmentState.updatedAt = new Date();

        equipmentState = await equipmentState.save();
        res.send(equipmentState);

    } catch (e) {
        console.log(e);
        res.status(500).send('Error updating Equipment State');
    }
});

// --- DELETE: Eliminar Estado de Equipo por ID (Solo Admin) ---
router.delete('/:id', [validarJWT, validarRolAdmin], async (req, res) => {
    try {
        const result = await EquipmentState.findByIdAndDelete(req.params.id);

        if (!result) {
            return res.status(404).send('Equipment State not found');
        }

        res.status(204).send();

    } catch (e) {
        console.log(e);
        res.status(500).send('Error deleting Equipment State');
    }
});

module.exports = router;