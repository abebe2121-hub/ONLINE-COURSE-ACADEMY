
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Quiz = sequelize.define('Quiz', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  title: {
    type: DataTypes.STRING(200),
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  passingScore: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 70,
  },
  timeLimit: {
    type: DataTypes.INTEGER,
    defaultValue: 30,
  },
  isPublished: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  lessonId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
}, {
  tableName: 'quizzes',
  timestamps: true,
});

module.exports = Quiz;
