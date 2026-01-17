const userRepository = require('./user.repository');

/**
 * User Service
 * Contains business logic for user operations.
 */

// CREATE
const createUser = async (userData) => {
    return await userRepository.create(userData);
};

// READ - All
const getAllUsers = async () => {
    return await userRepository.findAll();
};

// READ - By ID
const getUserById = async (id) => {
    const user = await userRepository.findById(id);
    if (!user) {
        const error = new Error('User not found');
        error.statusCode = 404;
        throw error;
    }
    return user;
};

// UPDATE
const updateUser = async (id, userData) => {
    const user = await userRepository.update(id, userData);
    if (!user) {
        const error = new Error('User not found');
        error.statusCode = 404;
        throw error;
    }
    return user;
};

// DELETE
const deleteUser = async (id) => {
    const result = await userRepository.remove(id);
    if (!result) {
        const error = new Error('User not found');
        error.statusCode = 404;
        throw error;
    }
    return { message: 'User deleted successfully' };
};

module.exports = {
    createUser,
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser,
};
