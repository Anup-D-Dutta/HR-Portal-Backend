const leaveService =
require("./leave.service");

const {
  applyLeaveSchema,
} = require(
  "./leave.validation"
);

const applyLeave =
async (req, res, next) => {

  try {

    const { error } =
      applyLeaveSchema
      .validate(req.body);

    if (error) {
      return res.status(400)
      .json({
        success: false,
        message:
          error.details[0]
          .message,
      });
    }

    const result =
      await leaveService
      .applyLeave(
        req.body
      );

    res.status(201).json({
      success: true,
      data: result,
    });

  } catch (error) {
    next(error);
  }
};

const getLeaves =
async (req, res, next) => {

  try {

    const leaves =
      await leaveService
      .getLeaves();

    res.json({
      success: true,
      data: leaves,
    });

  } catch (error) {
    next(error);
  }
};

const approveLeave =
async (req, res, next) => {

  try {

    const result =
      await leaveService
      .approveLeave(
        req.params.id,
        req.user.userId
      );

    res.json({
      success: true,
      data: result,
    });

  } catch (error) {
    next(error);
  }
};

const rejectLeave =
async (req, res, next) => {

  try {

    const result =
      await leaveService
      .rejectLeave(
        req.params.id,
        req.user.userId
      );

    res.json({
      success: true,
      data: result,
    });

  } catch (error) {
    next(error);
  }
};

const getEmployeeLeaves =
async (req, res, next) => {

  try {

    const leaves =
      await leaveService
      .getEmployeeLeaves(
        req.params.employeeId
      );

    res.json({
      success: true,
      data: leaves
    });

  } catch (error) {

    next(error);

  }
};

module.exports = {
  applyLeave,
  getLeaves,
  approveLeave,
  rejectLeave,
  getEmployeeLeaves
};