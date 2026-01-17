const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith('Bearer ')) {
        req.user = null;
        return next();
    }

    try {
        const token = authHeader.split(' ')[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Keep it minimal (best practice)
        req.user = {
            id: decoded.sub || decoded.id,
            email: decoded.email,
            role: decoded.role,
            name: decoded.name || 'User',
        };

        next();
    } catch (err) {
        req.user = null;
        next();
    }
};
