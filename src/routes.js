const express = require('express');
const router = express.Router();
const userRoutes = require('./modules/user/user.routes');
const authRoutes = require('./modules/auth/auth.routes');
const demoRoutes = require('./modules/demo/demo.routes');

router.use('/users', userRoutes);
router.use('/auth', authRoutes);
router.use('/demo', demoRoutes);

module.exports = router;
