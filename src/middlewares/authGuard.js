const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config/env');

/**
 * Middleware to protect routes that require authentication
 */
const authGuard = (req, res, next) => {
    const authHeader = req.headers['authorization'];

    if (!authHeader) {
        return res.redirect('/api/auth/login');
    }

    let token;
    if (authHeader.startsWith('Bearer ')) {
        token = authHeader.split(' ')[1];
    } else {
        token = authHeader;
    }

    if (!token) {
        return res.redirect('/api/auth/login');
    }

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        console.error('[AUTH DEBUG] JWT Verification Failed:', err.message);
        return res.redirect('/api/auth/login');
    }
};

module.exports = authGuard;
