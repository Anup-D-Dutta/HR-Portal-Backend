const notificationService =
require(
"./notification.service"
);

const {
  createNotificationSchema
} = require(
"./notification.validation"
);

const createNotification =
async (req,res,next) => {

  try {

    const { error } =
      createNotificationSchema
      .validate(req.body);

    if(error){

      return res.status(400)
      .json({
        success:false,
        message:
          error.details[0].message
      });

    }

    const result =
      await notificationService
      .createNotification(
        req.body.userId,
        req.body.title,
        req.body.message
      );

    res.status(201).json({
      success:true,
      data:result
    });

  } catch(error){
    next(error);
  }
};

const getMyNotifications =
async (req,res,next) => {

  try {

    const result =
      await notificationService
      .getMyNotifications(
        req.user.userId
      );

    res.json({
      success:true,
      data:result
    });

  } catch(error){
    next(error);
  }
};

const markAsRead =
async (req,res,next) => {

  try {

    const result =
      await notificationService
      .markAsRead(
        req.params.id
      );

    res.json({
      success:true,
      data:result
    });

  } catch(error){
    next(error);
  }
};

module.exports = {
  createNotification,
  getMyNotifications,
  markAsRead
};