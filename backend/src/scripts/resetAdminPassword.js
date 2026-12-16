
require('dotenv').config();

const bcrypt = require('bcryptjs');
const { sequelize, User } = require('../models');

async function resetAdminPassword() {
  try {
    const email = process.env.ADMIN_EMAIL;
    const password = process.env.ADMIN_PASSWORD;

    if (!email || !password) {
      throw new Error('ADMIN_EMAIL and ADMIN_PASSWORD must be configured in .env');
    }

    if (password.length < 12) {
      throw new Error('Password must contain at least 12 characters.');
    }

    await sequelize.authenticate();

    const admin = await User.findOne({
      where: {
        email: email.toLowerCase(),
        role: 'admin',
      },
    });

    if (!admin) {
      throw new Error('Administrator account not found.');
    }

    admin.password = await bcrypt.hash(password, 12);
    await admin.save();

    console.log('Administrator password reset successfully.');
    console.log('Admin email:', admin.email);
  } catch (error) {
    console.error('Password reset failed:', error.message);
    process.exitCode = 1;
  } finally {
    await sequelize.close();
  }
}

resetAdminPassword();
