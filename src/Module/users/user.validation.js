const Joi = require("joi");

const updateUserSchema = Joi.object({
  fullName: Joi.string()
    .min(3)
    .max(100),

  role: Joi.string()
    .valid(
      "Admin",
      "HR",
      "Manager",
      "Employee"
    ),

  isActive: Joi.boolean(),
});

module.exports = {
  updateUserSchema,
};