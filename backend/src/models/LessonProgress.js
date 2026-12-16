
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const LessonProgress = sequelize.define('LessonProgress', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  lessonId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  isCompleted: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  watchedSeconds: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  completedAt: DataTypes.DATE,
}, {
  tableName: 'lesson_progress',
  timestamps: true,
  indexes: [{
    unique: true,
    fields: ['userId', 'lessonId'],
  }],
});

module.exports = LessonProgress;
