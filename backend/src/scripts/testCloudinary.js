
require('dotenv').config();

const cloudinary = require('../config/cloudinary');

async function testCloudinary() {
  try {
    const result = await cloudinary.api.ping();

    console.log('Cloudinary connection successful!');
    console.log('Status:', result.status);
  } catch (error) {
    console.error('Cloudinary connection failed:', error.message);
  }
}

testCloudinary();
