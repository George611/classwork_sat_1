const express = require('express');
const cors = require('cors');
const auth = require('./middlewares/auth.middleware');
const audit = require('./middlewares/audit.middleware');
const logger = require('./middlewares/logger.middleware');
const routes = require('./routes');
const errorMiddleware = require('./middlewares/error.middleware');

const app = express();

// Global Middlewares
app.use(cors()); // Enable CORS
app.use(express.json());
app.use(auth);      // 1️⃣ Decode JWT (Populate req.user)
app.use(audit);     // 2️⃣ Build audit fields (Populate req.audit)
app.use(logger);    // 3️⃣ Log everything (Winston + Morgan)

app.use(express.static('public')); // Serve the frontend

// Routes
app.get('/health', (req, res) => res.status(200).send('OK'));
app.get('/', (req, res) => res.sendFile(__dirname + '/public/index.html'));
app.use('/api', routes);

// Swagger Documentation
const swaggerUi = require('swagger-ui-express');
const swaggerSpecs = require('./config/swagger');
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpecs));

// Catch-all route to redirect back to token info
app.use((req, res) => {
    res.redirect('/api/auth/token-api');
});

// Error handling
app.use(errorMiddleware);

module.exports = app;
