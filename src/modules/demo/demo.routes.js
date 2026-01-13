const express = require('express');
const authGuard = require('../../middlewares/auth.middleware');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Demo
 *   description: Demo routes for testing authentication
 */

/**
 * @swagger
 * /demo/public:
 *   get:
 *     summary: Accessible by everyone
 *     tags: [Demo]
 *     responses:
 *       200:
 *         description: Success message
 */
router.get('/public', (req, res) => {
    res.send('Anyone can access this');
});

/**
 * @swagger
 * /demo/private:
 *   get:
 *     summary: Requires authentication
 *     tags: [Demo]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Personalized welcome message
 *       401:
 *         description: No token provided
 *       403:
 *         description: Unauthorized
 */
router.get('/private', authGuard, (req, res) => {
    // Note: Using email as fallback since name might not be in the token payload
    const identifier = req.user.name || req.user.email || 'User';
    res.send(`Hello ${identifier}, you accessed a protected route!`);
});

module.exports = router;
