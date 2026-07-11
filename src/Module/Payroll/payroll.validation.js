const Joi = require("joi");

const generatePayrollSchema =
  Joi.object({

    employeeId:
      Joi.number().required(),

    payMonth:
      Joi.number()
      .min(1)
      .max(12)
      .required(),

    payYear:
      Joi.number()
      .required(),

    basicSalary:
      Joi.number()
      .required(),

    allowance:
      Joi.number()
      .default(0),

    bonus:
      Joi.number()
      .default(0),

    deduction:
      Joi.number()
      .default(0),

    tax:
      Joi.number()
      .default(0)
  });

module.exports = {
  generatePayrollSchema
};