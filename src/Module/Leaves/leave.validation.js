const Joi = require("joi");

const applyLeaveSchema = Joi.object({
  employeeId: Joi.number().required(),

  leaveType: Joi.string()
    .valid(
      "Sick",
      "Casual",
      "Annual",
      "Emergency"
    )
    .required(),

  startDate: Joi.date().required(),

  endDate: Joi.date()
    .min(Joi.ref("startDate"))
    .required(),

  reason: Joi.string()
    .max(500)
    .required(),
});

module.exports = {
  applyLeaveSchema,
};