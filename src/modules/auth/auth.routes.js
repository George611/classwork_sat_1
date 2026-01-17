const express = require('express');
const router = express.Router();
const authController = require('./auth.controller');

/**
 * @swagger
 * /auth/token-api:
 *   get:
 *     summary: Information about the Token-based API access
 *     tags: [Auth]
 *     security: []
 *     responses:
 *       200:
 *         description: Information returned
 */
router.get("/token-api", authController.getTokenInfo);

/**
 * @swagger
 * /auth/generate-token:
 *   get:
 *     summary: Generate a test token instantly (no password required)
 *     tags: [Auth]
 *     security: []
 *     responses:
 *       200:
 *         description: Token generated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                 token:
 *                   type: string
 */
router.get("/generate-token", authController.generateToken);

module.exports = router;
