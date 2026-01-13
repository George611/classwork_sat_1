const express = require('express');
const app = express();
const routes = require('./routes');
const errorMiddleware = require('./middlewares/error.middleware');

app.use(express.json());

// Routes
app.use('/api', routes);

const swaggerUi = require('swagger-ui-express');
const swaggerSpecs = require('./config/swagger');

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpecs));

// Error handling
app.use(errorMiddleware);

module.exports = app;
