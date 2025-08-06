// app.js
const express = require('express');
const routes = require('./routes/routes');

const app = express();
app.use(express.json()); // Middleware para json
app.use('/api', routes); // Prefixa as rotas
module.exports = app; // Exporta a instância do aplicativo