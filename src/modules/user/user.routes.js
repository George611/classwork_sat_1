const express = require('express');
const router = express.Router();
const userController = require('./user.controller');
const validate = require('../../middlewares/validation.middleware');
const userValidation = require('./user.validation');
const authGuard = require('../../middlewares/auth.middleware');

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: The users managing API
 */

/**
 * @swagger
 * /users:
 *   get:
 *     summary: Returns the list of all the users
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: The list of the users
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/User'
 *       401:
 *         description: Unauthorized - Token not provided
 *       403:
 *         description: Forbidden - Invalid token
 *   post:
 *     summary: Create a new user
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/User'
 *     responses:
 *       201:
 *         description: The created user
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       500:
 *         description: Some server error
 */

router.get('/', authGuard, userController.getUsers);
router.post('/', validate(userValidation.createUser), userController.createUser);

module.exports = router;
