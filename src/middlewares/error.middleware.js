module.exports = (err, req, res, next) => {
    const statusCode = err.statusCode || 500;

    // Log the full error to the terminal for debugging
    console.error(`[ERROR] ${statusCode}: ${err.message}`);
    console.error(err.stack);

    res.status(statusCode).json({
        message: err.message || 'Internal Server Error',
        stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
    });
};
