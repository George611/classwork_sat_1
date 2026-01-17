const logger = require('../config/logger');

module.exports = (err, req, res, next) => {
    let statusCode = err.statusCode || 500;
    let message = err.message || 'Internal Server Error';

    // Handle Sequelize validation errors (like UNIQUE constraint)
    if (err.name === 'SequelizeUniqueConstraintError') {
        statusCode = 409; // Conflict
        message = `Duplicate entry: ${err.errors?.[0]?.path || 'field'} already exists`;
    }

    if (err.name === 'SequelizeValidationError') {
        statusCode = 400;
        message = err.errors?.map(e => e.message).join(', ') || 'Validation error';
    }

    // Log the full error to the terminal and file
    logger.error(`${statusCode}: ${message}`, { stack: err.stack });

    res.status(statusCode).json({
        message,
        stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
    });
};
