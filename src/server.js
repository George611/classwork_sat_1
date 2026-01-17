const app = require('./app');
const { PORT } = require('./config/env');
const logger = require('./utils/logger');

const { connectDB } = require('./config/db');

// Handle unhandled promises/errors
process.on('unhandledRejection', (err) => {
    logger.error('Unhandled Rejection:', err);
});
process.on('uncaughtException', (err) => {
    logger.error('Uncaught Exception:', err);
});

// Connect to Database and Start Server
const startServer = async () => {
    connectDB(); // Start connection in background
    app.listen(PORT, '0.0.0.0', () => {
        logger.info(`Server is running on port ${PORT}`);
    });
};

startServer();
