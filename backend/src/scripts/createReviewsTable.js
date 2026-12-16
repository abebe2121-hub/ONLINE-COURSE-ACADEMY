
require('dotenv').config();

const { sequelize } = require('../models');

async function createReviewsTable() {
  try {
    await sequelize.authenticate();

    console.log('MySQL connected successfully.');

    await sequelize.getQueryInterface().createTable('reviews', {
      id: {
        type: sequelize.Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      userId: {
        type: sequelize.Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      courseId: {
        type: sequelize.Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'courses',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      rating: {
        type: sequelize.Sequelize.INTEGER,
        allowNull: false,
      },
      comment: {
        type: sequelize.Sequelize.TEXT,
        allowNull: false,
      },
      isApproved: {
        type: sequelize.Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: true,
      },
      createdAt: {
        type: sequelize.Sequelize.DATE,
        allowNull: false,
      },
      updatedAt: {
        type: sequelize.Sequelize.DATE,
        allowNull: false,
      },
    });

    await sequelize.getQueryInterface().addIndex(
      'reviews',
      ['userId', 'courseId'],
      {
        unique: true,
        name: 'reviews_user_course_unique',
      }
    );

    console.log('Reviews table created successfully!');
  } catch (error) {
    console.error('Reviews table creation failed:', error.message);
    process.exitCode = 1;
  } finally {
    await sequelize.close();
  }
}

createReviewsTable();
