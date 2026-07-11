const Joi = require("joi");

const registerSchema = Joi.object({
    fullName: Joi.string()
        .min(3)
        .max(100)
        .required(),

    email: Joi.string()
        .email()
        .required(),

    password: Joi.string()
        .min(8)
        .max(30)
        .required(),

    role: Joi.string()
        .valid("Admin", "HR", "Manager", "Employee")
        .required(),
});

const loginSchema = Joi.object({
    email: Joi.string()
        .email()
        .required(),

    password: Joi.string()
        .required(),
});

module.exports = {
    registerSchema,
    loginSchema,
};