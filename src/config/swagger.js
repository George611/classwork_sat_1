const swaggerJSDoc = require("swagger-jsdoc");

const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Homework API",
            version: "2.0.0",
            description: "A feature-based modular Node.js API with JWT authentication.",
        },
        servers: [
            {
                url: "http://localhost:3000/api",
                description: "Local Development Server",
            }
        ],
        security: [{ BearerAuth: [] }],
        components: {
            securitySchemes: {
                BearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT",
                }
            },
            schemas: {
                User: {
                    type: "object",
                    required: ["username", "email", "password"],
                    properties: {
                        username: {
                            type: "string",
                            example: "George",
                        },
                        email: {
                            type: "string",
                            example: "george@email.com",
                        },
                        password: {
                            type: "string",
                            example: "password123",
                        },
                    },
                },
            },
        },
    },
    apis: [
        "./src/routes.js",
        "./src/modules/**/*.js"
    ],
};

module.exports = swaggerJSDoc(options);
