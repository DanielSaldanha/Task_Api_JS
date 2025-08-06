// model.js
const { Sequelize, DataTypes } = require('sequelize');

const sequelize = new Sequelize('mydb', 'root', '', {
    host: 'localhost',
    dialect: 'mysql',
});

const Lista = sequelize.define('Lista', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    tarefa: {
        type: DataTypes.STRING,
        allowNull: false,
    },
}, {
    tableName: 'lista',
    timestamps: false,
});

(async () => {
    await sequelize.sync();
})();

module.exports = { Lista, sequelize };