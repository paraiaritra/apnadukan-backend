// backend/utils/generateToken.js
import jwt from 'jsonwebtoken';

/**
 * Generate JWT token
 * @param {string} id - User MongoDB ID
 */
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

export default generateToken;
