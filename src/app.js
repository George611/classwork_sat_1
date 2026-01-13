const express = require('express');
const cors = require('cors');
const app = express();
const routes = require('./routes');
const errorMiddleware = require('./middlewares/error.middleware');

app.use(cors()); // Enable CORS for all origins
app.use(express.json());
app.use(express.static('public')); // Serve the frontend

// Routes
app.get('/', (req, res) => res.sendFile(__dirname + '/public/index.html'));
app.use('/api', routes);

const swaggerUi = require('swagger-ui-express');
const swaggerSpecs = require('./config/swagger');

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpecs));

// Catch-all route to redirect back to login
app.use((req, res) => {
    res.redirect('/api/auth/login');
});

// Error handling
app.use(errorMiddleware);

module.exports = app;
