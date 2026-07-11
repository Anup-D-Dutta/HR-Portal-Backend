const Joi = require("joi");

const createNotificationSchema =
Joi.object({

  userId:
    Joi.number().required(),

  title:
    Joi.string()
    .max(255)
    .required(),

  message:
    Joi.string()
    .max(1000)
    .required()

});

module.exports = {
  createNotificationSchema
};