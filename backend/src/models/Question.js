
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Question = sequelize.define('Question', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  questionText: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  questionType: {
    type: DataTypes.ENUM('multiple_choice', 'true_false'),
    defaultValue: 'multiple_choice',
  },
  points: {
    type: DataTypes.INTEGER,
    defaultValue: 1,
  },
  order: {
    type: DataTypes.INTEGER,
    defaultValue: 1,
  },
  quizId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
}, {
  tableName: 'questions',
  timestamps: true,
});

module.exports = Question;
