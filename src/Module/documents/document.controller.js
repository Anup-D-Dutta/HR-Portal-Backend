const documentService =
require("./document.service");

const { sql } =
require("../../config/db");

const uploadDocument =
async (req,res,next) => {

  try {

    const userId =
      req.user.userId;

    const employee =
      await sql.query`

        SELECT EmployeeID

        FROM Employees

        WHERE UserID =
        ${userId}

      `;

    const employeeId =
      employee.recordset[0]
      .EmployeeID;

    const result =
      await documentService
      .uploadDocument(
        employeeId,
        req.body.documentType,
        req.file
      );

    res.status(201).json({
      success:true,
      data:result
    });

  } catch(error){
    next(error);
  }
};

const getDocuments =
async (req,res,next) => {

  try {

    const userId =
      req.user.userId;

    const employee =
      await sql.query`

        SELECT EmployeeID

        FROM Employees

        WHERE UserID =
        ${userId}

      `;

    const docs =
      await documentService
      .getDocuments(
        employee.recordset[0]
        .EmployeeID
      );

    res.json({
      success:true,
      data:docs
    });

  } catch(error){
    next(error);
  }
};

const getAllDocuments =
async (req,res,next) => {

  try {

    const docs =
      await documentService
      .getAllDocuments();

    res.json({
      success:true,
      data:docs
    });

  } catch(error){
    next(error);
  }
};

module.exports = {
  uploadDocument,
  getDocuments,
  getAllDocuments
};