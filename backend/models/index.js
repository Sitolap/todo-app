const { Sequelize } = require('sequelize');
const config = require('../config/database.js');

const sequelize = new Sequelize(
  config.development.database,
  config.development.username,
  config.development.password,
  config.development
);

const db = {
  sequelize,
  Sequelize,
  Category: require('./Category')(sequelize, Sequelize),
  Todo: require('./Todo')(sequelize, Sequelize)
};

// Setup associations
db.Category.hasMany(db.Todo, { foreignKey: 'category_id', as: 'todos' });
db.Todo.belongsTo(db.Category, { foreignKey: 'category_id', as: 'category' });

module.exports = db;