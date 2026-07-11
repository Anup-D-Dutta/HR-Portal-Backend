const Joi = require("joi");

const createDepartmentSchema =
  Joi.object({

    departmentName:
      Joi.string()
        .min(2)
        .max(100)
        .required(),

    description:
      Joi.string()
        .allow("")
        .optional(),

    status:
      Joi.string()
        .valid(
          "Active",
          "Inactive"
        )
        .optional(),

    managerID:
      Joi.number()
        .allow(null, "")
        .optional()

  });

module.exports = {
  createDepartmentSchema,
};