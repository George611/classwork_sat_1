const swaggerJSDoc = require("swagger-jsdoc");

const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Homework API",
            version: "1.0.0",
            description: "API documentation for the Homework Project",
        },
        servers: [
            {
                url: "http://localhost:3000/api",
                description: "Development server",
            },
        ],
        tags: [
            {
                name: "Users",
                description: "The users managing API",
            },
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT",
                },
            },
            schemas: {
                User: {
                    type: "object",
                    required: ["name", "email"],
                    properties: {
                        id: {
                            type: "integer",
                            example: 1,
                        },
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
        security: [
            {
                bearerAuth: [],
            },
        ],
    },
    apis: ["./src/routes.js", "./src/modules/**/*.js"],
};

module.exports = swaggerJSDoc(options);
