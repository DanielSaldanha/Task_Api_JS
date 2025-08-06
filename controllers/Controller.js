// controllers/controller.js
const { Lista } = require('../model/model'); // Importa o modelo

class Controller {
    async create(req, res) {
        const { tarefa } = req.body;

        if (!tarefa) {
            return res.status(400).json({ error: "O campo 'tarefa' é obrigatório." });
        }

        try {
            const novaTarefa = await Lista.create({ tarefa });
            res.status(201).json(novaTarefa);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async read(req, res) {
        try {
            const items = await Lista.findAll();
            res.status(200).json(items);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async readID(req, res) {
        const { id } = req.params;
        try {
            const tarefa = await Lista.findByPk(id);
            tarefa ? res.json(tarefa) : res.status(404).json({ message: "Tarefa não encontrada" });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async update(req, res) {
        const { id } = req.params;
        const { tarefa } = req.body;

        try {
            const lista = await Lista.findByPk(id);
            if (lista) {
                lista.tarefa = tarefa;
                await lista.save();
                res.json(lista);
            } else {
                res.status(404).json({ message: "Tarefa não encontrada" });
            }
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async delete(req, res) {
        const { id } = req.params;
        try {
            const resultado = await Lista.destroy({ where: { id } });
            resultado ? res.status(204).send() : res.status(404).json({ message: "Tarefa não encontrada" });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = new Controller(); // Exporta a instância