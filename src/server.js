const app = require('./app');
const { PORT } = require('./config/env');
const logger = require('./utils/logger');

const { connectDB } = require('./config/db');

// Connect to Database and Start Server
const startServer = async () => {
    await connectDB();
    app.listen(PORT, '0.0.0.0', () => {
        logger.info(`Server is running on port ${PORT}`);
    });
};

startServer();
