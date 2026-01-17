const getPublic = (req, res) => {
    res.send('Anyone can access this');
};

const getPrivate = (req, res) => {
    res.json({
        message: `Hello ${req.user.name || 'User'}, you accessed a protected route!`,
        audit: req.audit
    });
};

module.exports = {
    getPublic,
    getPrivate,
};
