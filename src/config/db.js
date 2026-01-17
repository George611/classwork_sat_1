const { Sequelize } = require('sequelize');
const { DB_DIALECT, DB_STORAGE, DB_URL, DB_HOST, DB_USER, DB_PASSWORD, DB_NAME, DB_PORT, NODE_ENV } = require('./env');
const logger = require('../utils/logger');

let sequelize;

// Use SQLite for local development (no external database needed)
if (DB_DIALECT === 'sqlite') {
    logger.info('Using SQLite database (local file)');
    sequelize = new Sequelize({
        dialect: 'sqlite',
        storage: DB_STORAGE,
        logging: false,
    });
} else if (DB_URL) {
    // Use connection URL (Railway/Production)
    logger.info('Using database URL connection');
    sequelize = new Sequelize(DB_URL, {
        dialect: 'mysql',
        logging: false,
        dialectOptions: {
            ssl: NODE_ENV === 'production' ? { rejectUnauthorized: false } : undefined,
        },
    });
} else {
    // Use individual credentials
    logger.info(`Connecting to ${DB_HOST}:${DB_PORT}/${DB_NAME}`);
    sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASSWORD, {
        host: DB_HOST,
        port: DB_PORT,
        dialect: 'mysql',
        logging: false,
    });
}

const connectDB = async () => {
    try {
        logger.info('Attempting to connect to database...');
        await sequelize.authenticate();
        logger.info('Database connected successfully');

        // Sync models (creates tables if they don't exist)
        await sequelize.sync();
        logger.info('Database synced');
    } catch (error) {
        logger.error('Database connection failed:', error.message);
    }
};

module.exports = { sequelize, connectDB };
