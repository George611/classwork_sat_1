const User = require('./user.model');

const getAllUsers = async () => {
    return await User.findAll();
};

const createUser = async (userData) => {
    return await User.create(userData);
};

module.exports = {
    getAllUsers,
    createUser,
};
