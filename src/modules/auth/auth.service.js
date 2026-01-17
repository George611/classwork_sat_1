const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../../config/env');

const generateTestToken = () => {
    const testPayload = {
        name: 'Test User',
        email: 'test@demo.com',
        role: 'tester'
    };

    return jwt.sign(testPayload, JWT_SECRET, { expiresIn: '24h' });
};

const getTokenApiInfo = () => {
    return {
        message: "Welcome to the Token API portal",
        instructions: "To access protected routes, provide your token in the 'Authorization: Bearer <token>' header.",
        test_endpoints: {
            generate_token: "GET /api/auth/generate-token",
            protected_demo: "GET /api/demo/private"
        }
    };
};

module.exports = {
    generateTestToken,
    getTokenApiInfo,
};
