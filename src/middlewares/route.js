const express = require('express');
const authGuard = require('./authGuard');

const router = express.Router();

router.get('/public', (req, res) => {
    res.send('Anyone can access this');
});

// ✅ Protected route
router.get('/private', authGuard, (req, res) => {
    res.send(`Hello ${req.user.name || 'User'}, you accessed a protected route!`);
});

module.exports = router;
