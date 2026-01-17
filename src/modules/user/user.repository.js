const User = require('./user.model');

/**
 * User Repository
 * Handles all database operations for the User model.
 */

// CREATE
const create = async (userData) => {
    return await User.create(userData);
};

// READ - All
const findAll = async () => {
    return await User.findAll();
};

// READ - By ID
const findById = async (id) => {
    return await User.findByPk(id);
};

// READ - By Email
const findByEmail = async (email) => {
    return await User.findOne({ where: { email } });
};

// UPDATE
const update = async (id, userData) => {
    const user = await User.findByPk(id);
    if (!user) return null;
    return await user.update(userData);
};

// DELETE
const remove = async (id) => {
    const user = await User.findByPk(id);
    if (!user) return null;
    await user.destroy();
    return true;
};

module.exports = {
    create,
    findAll,
    findById,
    findByEmail,
    update,
    remove,
};
