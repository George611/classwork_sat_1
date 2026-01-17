const logger = require('../config/logger');

/**
 * Hard guard middleware to protect routes.
 * Requires req.user to be populated by auth.middleware.js
 */
const guardMiddleware = (req, res, next) => {
    if (!req.user) {
        logger.warn(`Unauthorized access attempt to ${req.originalUrl}`);
        return res.redirect('/api/auth/token-api');
    }
    next();
};

module.exports = guardMiddleware;
