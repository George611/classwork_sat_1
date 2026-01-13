const { Sequelize } = require('sequelize');
const { DB_URL, DB_HOST, DB_USER, DB_PASSWORD, DB_NAME, DB_PORT, NODE_ENV } = require('./env');
const logger = require('../utils/logger');

const sequelizeOptions = {
    dialect: 'mysql',
    logging: false,
    pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000
    },
    // Adding retry logic for connection drops
    retry: {
        match: [
            /Connection lost: The server closed the connection/,
            /SequelizeConnectionError/,
            /SequelizeConnectionRefusedError/,
            /SequelizeHostNotFoundError/,
            /SequelizeHostNotReachableError/,
            /SequelizeInvalidConnectionError/,
            /SequelizeConnectionTimedOutError/
        ],
        max: 3
    }
};

// Railway often requires SSL in production
if (NODE_ENV === 'production' || DB_URL?.includes('rlwy.net') || DB_URL?.includes('railway')) {
    sequelizeOptions.dialectOptions = {
        ssl: {
            rejectUnauthorized: false
        }
    };
}

let sequelize;
logger.info(`Source: ${DB_URL ? 'URL' : 'Host/User/Pass'}`);

if (DB_URL) {
    sequelize = new Sequelize(DB_URL, sequelizeOptions);
} else {
    sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASSWORD, {
        ...sequelizeOptions,
        host: DB_HOST,
        port: DB_PORT,
    });
}

const connectDB = async () => {
    try {
        await sequelize.authenticate();
        logger.info('Database connected successfully');

        // Sync models
        await sequelize.sync();
        logger.info('Database synced');
    } catch (error) {
        logger.error('Database connection failed. Server will continue but DB features may not work.', error);
    }
};

module.exports = { sequelize, connectDB };
