
require('dotenv').config();

const bcrypt = require('bcryptjs');
const { sequelize, User } = require('../models');

async function createAdmin() {
  try {
    const fullName = process.env.ADMIN_NAME;
    const email = process.env.ADMIN_EMAIL;
    const password = process.env.ADMIN_PASSWORD;

    if (!fullName || !email || !password) {
      throw new Error(
        'ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD must be configured in .env'
      );
    }

    if (password.length < 12) {
      throw new Error(
        'Administrator password must contain at least 12 characters.'
      );
    }

    await sequelize.authenticate();

    const existingUser = await User.findOne({
      where: { email },
    });

    if (existingUser) {
      if (existingUser.role === 'admin') {
        console.log('An administrator with this email already exists.');
        return;
      }

      throw new Error(
        'This email already belongs to another account. Choose a different admin email.'
      );
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const admin = await User.create({
      fullName,
      email,
      password: hashedPassword,
      role: 'admin',
      isActive: true,
    });

    console.log('Administrator account created successfully.');
    console.log('Admin ID:', admin.id);
    console.log('Admin email:', admin.email);
    console.log('Admin role:', admin.role);
  } catch (error) {
    console.error('Admin creation failed:', error.message);
    process.exitCode = 1;
  } finally {
    await sequelize.close();
  }
}

createAdmin();
