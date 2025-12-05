// routes/inventory.js
const express = require('express');
const { check, validationResult } = require('express-validator');
const Inventory = require('../models/Inventory');
const { validarJWT } = require('../middlewares/validar-jwt');
const { validarRolAdmin, validarRolAdminDocente } = require('../middlewares/validar-rol');

const router = express.Router();

// --- GET: Listar Inventario (Admin o Docente) ---
router.get('/', [validarJWT, validarRolAdminDocente], async (req, res) => {
    try {
        // 🔑 Solo visualizar inventario para Docentes y Admin
        // .populate() reemplaza los IDs por los objetos completos de las referencias
        const inventory = await Inventory.find()
            .populate('user', 'name email role') // Trae campos específicos del usuario
            .populate('brand', 'name')
            .populate('equipmentState', 'name')
            .populate('equipmentType', 'name');

        res.send(inventory);
    } catch (e) {
        console.log(e);
        res.status(500).send('Error al listar inventario');
    }
});

// --- POST: Crear Inventario (Solo Admin) ---
router.post('/', [
    validarJWT,
    validarRolAdmin, // 🔑 Solo Administrador puede crear
    check('serial', 'invalid.serial').not().isEmpty(),
    check('model', 'invalid.model').not().isEmpty(),
    check('description', 'invalid.description').not().isEmpty(),
    check('color', 'invalid.color').not().isEmpty(),
    check('purchaseDate', 'invalid.purchaseDate').isISO8601().toDate(), // Valida formato de fecha
    check('price', 'invalid.price').isFloat({ gt: 0 }),
    // Validar que los IDs de referencia sean válidos (ObjectId)
    check('user', 'invalid.user').isMongoId(),
    check('brand', 'invalid.brand').isMongoId(),
    check('equipmentState', 'invalid.equipmentState').isMongoId(),
    check('equipmentType', 'invalid.equipmentType').isMongoId(),
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ message: errors.array() });
        }

        const { serial, model } = req.body;

        let inventoryExist = await Inventory.findOne({ serial });
        if (inventoryExist) {
            return res.status(400).send('Serial already exists');
        }

        inventoryExist = await Inventory.findOne({ model });
        if (inventoryExist) {
            return res.status(400).send('Model already exists');
        }

        let inventory = new Inventory(req.body);
        inventory.createdAt = new Date();
        inventory.updatedAt = new Date();

        inventory = await inventory.save();
        res.status(201).send(inventory);

    } catch (e) {
        console.log(e);
        res.status(500).send('Error al crear inventario');
    }
});

// --- PUT: Actualizar Inventario por ID (Solo Admin) ---
router.put('/:id', [
    validarJWT,
    validarRolAdmin,
    // ... Agregar validaciones opcionales para los campos que se pueden actualizar ...
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ message: errors.array() });
        }

        let inventory = await Inventory.findById(req.params.id);

        if (!inventory) {
            return res.status(404).send('Inventory item not found');
        }

        // Actualizar los campos que se envíen en req.body
        Object.assign(inventory, req.body);
        inventory.updatedAt = new Date();

        inventory = await inventory.save();
        res.send(inventory);

    } catch (e) {
        console.log(e);
        res.status(500).send('Error al actualizar inventario');
    }
});

module.exports = router;