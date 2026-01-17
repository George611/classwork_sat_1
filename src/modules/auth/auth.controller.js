const authService = require('./auth.service');

const getTokenInfo = (req, res) => {
    const info = authService.getTokenApiInfo();
    res.json(info);
};

const generateToken = (req, res) => {
    const token = authService.generateTestToken();
    res.json({
        status: "success",
        token: token,
        usage: "Use this token in the 'Authorization: Bearer <token>' header"
    });
};

module.exports = {
    getTokenInfo,
    generateToken,
};
