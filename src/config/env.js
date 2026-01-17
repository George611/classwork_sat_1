require('dotenv').config();

module.exports = {
    NODE_ENV: process.env.NODE_ENV || 'development',
    PORT: process.env.PORT || 3000,

    // Database Configuration
    DB_DIALECT: process.env.DB_DIALECT || 'sqlite',
    DB_STORAGE: process.env.DB_STORAGE || './database.sqlite',

    // MySQL/Railway (kept for production if needed later)
    DB_URL: process.env.MYSQL_URL || process.env.MYSQL_PUBLIC_URL || process.env.DATABASE_URL || '',
    DB_HOST: process.env.MYSQLHOST || process.env.DB_HOST || 'localhost',
    DB_USER: process.env.MYSQLUSER || process.env.DB_USER || 'root',
    DB_PASSWORD: process.env.MYSQLPASSWORD || process.env.DB_PASSWORD || '',
    DB_NAME: process.env.MYSQLDATABASE || process.env.DB_NAME || 'hw-db',
    DB_PORT: process.env.MYSQLPORT || process.env.DB_PORT || 3306,

    JWT_SECRET: process.env.JWT_SECRET || 'my-fallback-secret',
};
