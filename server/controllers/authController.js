import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import { config } from '../config/index.js';
import { readData, writeData } from '../utils/db.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function register(req, res, next) {
  try {
    const { firstName, lastName, name, email, password, confirmPassword } = req.body;

    const resolvedFirstName = (firstName || '').trim();
    const resolvedLastName = (lastName || '').trim();
    const fullName = (name || `${resolvedFirstName} ${resolvedLastName}`).trim();

    // 1. Validation: Name cannot be empty
    if (!fullName) {
      return res.status(400).json({
        success: false,
        message: 'First name and last name are required.'
      });
    }

    // 2. Validation: Email must be valid
    if (!email || !EMAIL_REGEX.test(email.trim())) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address.'
      });
    }

    // 3. Validation: Password security requirements
    if (!password || password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters long.'
      });
    }

    // 4. Validation: Passwords must match
    if (password !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: 'Password and Confirm Password do not match.'
      });
    }

    const cleanEmail = email.trim().toLowerCase();
    const users = readData('users.json', []);

    // 5. Validation: Duplicate email must be rejected
    const existingUser = users.find(u => u.email.toLowerCase() === cleanEmail);
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'An account with this email address already exists.'
      });
    }

    // Hash password with bcrypt
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = {
      id: uuidv4(),
      firstName: resolvedFirstName || fullName.split(' ')[0],
      lastName: resolvedLastName || fullName.split(' ').slice(1).join(' ') || '',
      name: fullName,
      email: cleanEmail,
      password: hashedPassword,
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    writeData('users.json', users);

    // Initial default profile
    const profiles = readData('profile.json', []);
    profiles.push({
      userId: newUser.id,
      firstName: newUser.firstName,
      lastName: newUser.lastName,
      name: newUser.name,
      email: newUser.email,
      phone: '',
      location: 'Mumbai',
      headline: 'Software Professional',
      preferredRole: 'AI Engineer',
      preferredLocations: ['Mumbai', 'Bangalore'],
      skills: ['Python', 'SQL', 'Machine Learning'],
      experience: '1–3 years'
    });
    writeData('profile.json', profiles);

    // Sign JWT token for immediate seamless login to Dashboard (Requirement 24)
    const token = jwt.sign(
      { id: newUser.id, email: newUser.email, name: newUser.name },
      config.jwtSecret,
      { expiresIn: '7d' }
    );

    return res.status(201).json({
      success: true,
      message: 'Account created successfully!',
      token,
      user: {
        id: newUser.id,
        firstName: newUser.firstName,
        lastName: newUser.lastName,
        name: newUser.name,
        email: newUser.email
      }
    });
  } catch (error) {
    next(error);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    if (!email || !email.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Email address is required.'
      });
    }

    if (!password) {
      return res.status(400).json({
        success: false,
        message: 'Password is required.'
      });
    }

    if (!EMAIL_REGEX.test(email.trim())) {
      return res.status(400).json({
        success: false,
        message: 'Invalid email or password.'
      });
    }

    const cleanEmail = email.trim().toLowerCase();
    const users = readData('users.json', []);
    const user = users.find(u => u.email.toLowerCase() === cleanEmail);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.'
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.'
      });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, name: user.name },
      config.jwtSecret,
      { expiresIn: '7d' }
    );

    return res.status(200).json({
      success: true,
      message: 'Logged in successfully.',
      token,
      user: {
        id: user.id,
        firstName: user.firstName || user.name.split(' ')[0],
        lastName: user.lastName || '',
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    next(error);
  }
}

export async function getMe(req, res, next) {
  try {
    const users = readData('users.json', []);
    const user = users.find(u => u.id === req.user.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found.'
      });
    }

    return res.status(200).json({
      success: true,
      user: {
        id: user.id,
        firstName: user.firstName || user.name.split(' ')[0],
        lastName: user.lastName || '',
        name: user.name,
        email: user.email,
        createdAt: user.createdAt
      }
    });
  } catch (error) {
    next(error);
  }
}
