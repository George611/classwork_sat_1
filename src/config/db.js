const { Sequelize } = require('sequelize');
const { DB_URL, DB_HOST, DB_USER, DB_PASSWORD, DB_NAME, DB_PORT, NODE_ENV } = require('./env');
const logger = require('../utils/logger');

const sequelizeOptions = {
    dialect: 'mysql',
    logging: false,
};

// Railway often requires SSL in production
if (NODE_ENV === 'production' || DB_URL?.includes('railway')) {
    sequelizeOptions.dialectOptions = {
        ssl: {
            rejectUnauthorized: false
        }
    };
}

let sequelize;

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
