const { v4: uuid } = require('uuid');

module.exports = (req, res, next) => {
    const now = new Date().toISOString();

    req.audit = {
        requestId: uuid(),
        createdAt: now,
        createdBy: req.user?.email || 'anonymous',
        modifiedAt: null,
        modifiedBy: null,
    };

    res.on('finish', () => {
        if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)) {
            req.audit.modifiedAt = new Date().toISOString();
            req.audit.modifiedBy = req.user?.email || 'anonymous';
        }
    });

    next();
};
