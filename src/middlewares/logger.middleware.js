const morgan = require('morgan');
const logger = require('../config/logger');

morgan.token('audit', (req) => JSON.stringify(req.audit));

const morganMiddleware = morgan(
    ':method :url :status - :response-time ms :audit',
    {
        stream: {
            write: (message) => logger.info(message.trim()),
        },
    }
);

module.exports = morganMiddleware;
