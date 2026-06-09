import User from '../models/User.js';
import generateToken from '../utils/generateToken.js';
import ApiResponse from '../utils/ApiResponse.js';
import asyncHandler from '../utils/asyncHandler.js';


const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.status(400).json(new ApiResponse(400, 'Email is already registered'));
  }

  const user = await User.create({ name, email, password });
  const token = generateToken(user._id);

  res.cookie('token', token, { httpOnly: true, maxAge: 7 * 24 * 60 * 60 * 1000 });

  return res.status(201).json(
    new ApiResponse(201, 'User registered successfully', {
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
      },
    })
  );
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    return res.status(401).json(new ApiResponse(401, 'Invalid email or password'));
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    return res.status(401).json(new ApiResponse(401, 'Invalid email or password'));
  }

  const token = generateToken(user._id);

  res.cookie('token', token, { httpOnly: true, maxAge: 7 * 24 * 60 * 60 * 1000 });

  return res.status(200).json(
    new ApiResponse(200, 'Login successful', {
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
      },
    })
  );
});

const getProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  if (!user) {
    return res.status(404).json(new ApiResponse(404, 'User not found'));
  }

  return res.status(200).json(
    new ApiResponse(200, 'Profile fetched successfully', {
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
      },
    })
  );
});

const logout = asyncHandler(async (req, res) => {
  res.clearCookie('token');
  return res.status(200).json(new ApiResponse(200, 'Logged out successfully'));
});

export { register, login, getProfile, logout };
