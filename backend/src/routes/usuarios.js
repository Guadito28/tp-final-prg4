const express = require('express');
const router = express.Router();
const controller = require('../controllers/usuarios.controller.js');

// Rutas para Usuarios
router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.post('/', controller.createItem);
router.put('/:id', controller.updateItem);
router.delete('/:id', controller.deleteItem);

module.exports = router;