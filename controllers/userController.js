// backend/controllers/userController.js
import User from '../models/User.js';
import generateToken from '../utils/generateToken.js';

/**
 * @desc    Register new user
 * @route   POST /api/users
 * @access  Public
 */
export const registerUser = async (req, res) => {
  const { name, mobile, password } = req.body;

  try {
    console.log('REGISTER DATA:', req.body);

    if (!name || !mobile || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const userExists = await User.findOne({ mobile });

    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const user = await User.create({
      name,
      mobile,
      password,
    });

    if (!user) {
      return res.status(400).json({ message: 'User not created' });
    }

    res.status(201).json({
      _id: user._id,
      name: user.name,
      mobile: user.mobile,
      role: user.role,
      token: generateToken(user._id),
    });

  } catch (error) {
    console.error('REGISTER ERROR:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * @desc    Login user
 * @route   POST /api/users/login
 * @access  Public
 */
export const authUser = async (req, res) => {
  const { mobile, password } = req.body;

  try {
    console.log('LOGIN DATA:', req.body);

    const user = await User.findOne({ mobile });

    if (!user) {
      return res.status(401).json({ message: 'User not found' });
    }

    const isMatch = await user.matchPassword(password);

    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid password' });
    }

    res.json({
      _id: user._id,
      name: user.name,
      mobile: user.mobile,
      role: user.role,
      token: generateToken(user._id),
    });

  } catch (error) {
    console.error('LOGIN ERROR:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * @desc    Get logged in user profile
 * @route   GET /api/users/profile
 * @access  Private
 */
export const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({
      _id: user._id,
      name: user.name,
      mobile: user.mobile,
      role: user.role,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};
