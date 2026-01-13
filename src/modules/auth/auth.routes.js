const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../../config/env');

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: User login
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: george@email.com
 *               password:
 *                 type: string
 *                 example: 123456
 *     responses:
 *       200:
 *         description: Login successful
 */
router.post("/login", (req, res) => {
    const { email } = req.body;

    // In a real app, verify user credentials here

    const token = jwt.sign({ email }, JWT_SECRET, { expiresIn: '1h' });

    res.json({
        token,
    });
});

router.get("/login", (req, res) => {
    res.send("Please use POST /api/auth/login with your credentials to receive a token.");
});

module.exports = router;
