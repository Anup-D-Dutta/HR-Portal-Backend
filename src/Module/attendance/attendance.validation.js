const Joi = require("joi");

const attendanceSchema =
Joi.object({
  employeeId:
    Joi.number().required()
});

module.exports = {
  attendanceSchema
};