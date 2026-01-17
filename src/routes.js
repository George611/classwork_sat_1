const express = require('express');
const router = express.Router();
const userRoutes = require('./modules/user/user.routes');
const authRoutes = require('./modules/auth/auth.routes');
const demoRoutes = require('./modules/demo/demo.routes');

const guard = require('./middlewares/guard.middleware');

router.use('/auth', authRoutes); // Auth module handles its own public/private routes
router.use('/users', userRoutes);
router.use('/demo', demoRoutes);

module.exports = router;
