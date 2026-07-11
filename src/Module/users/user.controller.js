const userService =
  require("./user.service");

const {
  updateUserSchema,
} = require("./user.validation");

const getUsers = async (
  req,
  res
) => {

  try {

    const users =
      await userService.getAllUsers();

    res.status(200).json({
      success: true,
      data: users,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

const getUser = async (
  req,
  res
) => {

  try {

    const user =
      await userService.getUserById(
        req.params.id
      );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      data: user,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

const updateUser = async (
  req,
  res
) => {

  try {

    const { error } =
      updateUserSchema.validate(
        req.body
      );

    if (error) {
      return res.status(400).json({
        success: false,
        message:
          error.details[0].message,
      });
    }

    const result =
      await userService.updateUser(
        req.params.id,
        req.body
      );

    res.status(200).json({
      success: true,
      data: result,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

const deleteUser = async (
  req,
  res
) => {

  try {

    const result =
      await userService.deleteUser(
        req.params.id
      );

    res.status(200).json({
      success: true,
      data: result,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

module.exports = {
  getUsers,
  getUser,
  updateUser,
  deleteUser,
};