const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config/env');

/**
 * Middleware to protect routes that require authentication
 */
const authGuard = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    if (!authHeader) return res.status(401).json({ message: 'No token provided' });

    let token;
    if (authHeader.startsWith('Bearer ')) {
        token = authHeader.split(' ')[1];
    } else {
        token = authHeader; // Fallback if user didn't include "Bearer"
    }

    if (!token) return res.status(401).json({ message: 'Invalid token' });

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded; // attach user info to request
        next(); // allow access
    } catch (err) {
        console.error('[AUTH DEBUG] JWT Verification Failed:', err.message);
        return res.status(403).json({ message: 'Unauthorized' });
    }
};

module.exports = authGuard;
