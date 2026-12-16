
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Answer = sequelize.define('Answer', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  answerText: {
    type: DataTypes.STRING(500),
    allowNull: false,
  },
  isCorrect: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  questionId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
}, {
  tableName: 'answers',
  timestamps: true,
});

module.exports = Answer;
