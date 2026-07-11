const departmentService =
  require("./department.service");

const {
  createDepartmentSchema,
} = require(
  "./department.validation"
);

const createDepartment =
  async (req, res, next) => {

    try {

      const { error } =
        createDepartmentSchema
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
        await departmentService
          .createDepartment(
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

const getDepartments =
  async (req, res, next) => {

    try {

      const departments =
        await departmentService
          .getDepartments();

      res.json({
        success: true,
        data: departments,
      });

    } catch (error) {
      next(error);
    }
  };

const getDepartmentById =
  async (req, res, next) => {

    try {

      const department =
        await departmentService
          .getDepartmentById(
            req.params.id
          );

      if (!department) {
        return res.status(404)
          .json({
            success: false,
            message:
              "Department not found",
          });
      }

      res.json({
        success: true,
        data: department,
      });

    } catch (error) {
      next(error);
    }
  };

const updateDepartment =
  async (req, res, next) => {

    try {

      const result =
        await departmentService
          .updateDepartment(
            req.params.id,
            req.body
          );

      res.json({
        success: true,
        data: result
      });

    } catch (error) {

      next(error);

    }

  };

const deleteDepartment =
  async (req, res, next) => {

    try {

      const result =
        await departmentService
          .deleteDepartment(
            req.params.id
          );

      res.json({
        success: true,
        data: result
      });

    } catch (error) {

      next(error);

    }

  };

module.exports = {
  createDepartment,
  getDepartments,
  getDepartmentById,
  updateDepartment,
  deleteDepartment,
};