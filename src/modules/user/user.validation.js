const Joi = require('joi');

const createUser = Joi.object({
    username: Joi.string().required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
});

const updateUser = Joi.object({
    username: Joi.string().optional(),
    email: Joi.string().email().optional(),
    password: Joi.string().min(6).optional(),
}).min(1); // At least one field required

module.exports = {
    createUser,
    updateUser,
};
