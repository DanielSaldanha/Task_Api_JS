// routes/routes.js
const express = require('express');
const router = express.Router();
const Controller = require('../controllers/Controller');

// Definição das rotas
router.post('/listas', (req, res) => Controller.create(req, res));
router.get('/listas', (req, res) => Controller.read(req, res));
router.get('/listas/:id', (req, res) => Controller.readID(req, res));
router.put('/listas/:id', (req, res) => Controller.update(req, res));
router.delete('/listas/:id', (req, res) => Controller.delete(req, res));

module.exports = router;