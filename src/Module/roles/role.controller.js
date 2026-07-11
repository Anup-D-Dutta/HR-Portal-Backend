const roleService =
require("./role.service");

const getRoles =
async (req, res, next) => {

  try {

    const roles =
      await roleService
      .getRoles();

    res.json({
      success: true,
      data: roles
    });

  } catch (error) {

    next(error);

  }

};

module.exports = {
  getRoles
};