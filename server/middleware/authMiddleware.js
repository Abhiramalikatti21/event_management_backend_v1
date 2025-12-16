const jwt = require('jsonwebtoken');
const User = require('../models/User');

// 1. Protect Middleware: Verifies the Token (Authentication)
const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // Get token from header
      token = req.headers.authorization.split(' ')[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Get user from the token and attach to request
      // We exclude the password for security
      // Note: This 'req.user' object now contains the 'role' field (manager/user)
      req.user = await User.findById(decoded.id).select('-password');

      next();
    } catch (error) {
      console.error(error);
      res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    res.status(401).json({ message: 'Not authorized, no token' });
  }
};

// 2. Manager Middleware: Verifies the Role (Authorization)
// This must be used AFTER 'protect' because it relies on req.user
const managerOnly = (req, res, next) => {
  if (req.user && req.user.role === 'manager') {
    next(); // User is a manager, proceed
  } else {
    res.status(403).json({ message: 'Access denied. Managers only.' });
  }
};

module.exports = { protect, managerOnly };