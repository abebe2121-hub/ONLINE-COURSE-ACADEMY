
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Certificate = sequelize.define('Certificate', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  courseId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  certificateNumber: {
    type: DataTypes.STRING(100),
    allowNull: false,
    unique: true,
  },
  certificateUrl: {
    type: DataTypes.STRING(500),
    allowNull: true,
  },
  issuedAt: {
    type: DataTypes.DATE,
    allowNull: true,
  },
}, {
  tableName: 'certificates',
  timestamps: true,
});

module.exports = Certificate;
