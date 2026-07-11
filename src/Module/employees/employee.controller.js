const { sql } = require('../../config/db');
const employeeService =
  require("./employee.service");

const getEmployees = async (req, res) => {
  try {
    const result = await sql.query("SELECT * FROM Employees");

    res.json(result.recordset);
  }
  catch (error) {
    res.status(500).json(error);
  }
}

const addEmployee = async (req, res) => {
  try {

    const result =
      await employeeService.createEmployee(
        req.body
      );

    res.status(201).json({
      success: true,
      data: result
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};


const editEmployee = async (
  req,
  res,
  next
) => {

  try {

    const id = req.params.id;

    const result =
      await employeeService.updateEmployee(
        id,
        req.body
      );

    res.status(200).json({
      success: true,
      data: result
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

const deleteEmployee = async (
  req,
  res,
  next
) => {

  try {

    const id =
      req.params.id;

    const result =
      await employeeService
        .deleteEmployee(id);

    res.status(200).json({
      success: true,
      data: result
    });

  } catch (error) {

    next(error);

  }

};
const getEmployeeProfile = async (
  req,
  res
) => {
  try {

    const employee =
      await employeeService.getEmployeeProfile(
        req.params.userId
      );

    res.status(200).json(employee);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};

const updateProfilePhoto =
  async (req, res) => {

    try {

      const userId =
        req.user.userId;

      if (!req.file) {

        return res.status(400).json({
          message:
            "No image uploaded"
        });

      }

      const imagePath =
        `uploads/profile/${req.file.filename}`;

      await sql.query`

      UPDATE Employees

      SET ProfilePhoto =
      ${imagePath}

      WHERE UserID =
      ${userId}

    `;

      res.json({
        success: true,
        profilePhoto:
          imagePath
      });

    } catch (error) {

      console.error(error);

      res.status(500).json({
        message:
          error.message
      });

    }

  };

module.exports = {
  getEmployees,
  addEmployee,
  editEmployee,
  deleteEmployee,
  getEmployeeProfile,
  updateProfilePhoto
}