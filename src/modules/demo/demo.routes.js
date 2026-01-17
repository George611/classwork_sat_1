const express = require('express');
const router = express.Router();
const demoController = require('./demo.controller');

/**
 * @swagger
 * /demo/public:
 *   get:
 *     summary: Demo path (Public context provided)
 *     tags: [Demo]
 *     responses:
 *       200:
 *         description: Success
 */
router.get('/public', demoController.getPublic);

/**
 * @swagger
 * /demo/private:
 *   get:
 *     summary: Protected access demo
 *     tags: [Demo]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Success
 *       401:
 *         description: Unauthorized (Redirects to Token API)
 */
const guard = require('../../middlewares/guard.middleware');

router.get('/private', guard, demoController.getPrivate);

module.exports = router;
