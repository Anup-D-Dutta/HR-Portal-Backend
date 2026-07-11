const { sql } =
  require("../../config/db");

const uploadDocument =
  async (
    employeeId,
    documentType,
    file
  ) => {

    await sql.query`

INSERT INTO Documents
(
  EmployeeID,
  DocumentType,
  FileName,
  FilePath
)

VALUES
(
  ${employeeId},
  ${documentType},
  ${file.filename},
  ${`uploads/documents/${file.filename}`}
)
`;

    return {
      message:
        "Document uploaded successfully"
    };
  };

const getDocuments =
  async (employeeId) => {

    const result =
      await sql.query`

      SELECT *

      FROM Documents

      WHERE EmployeeID =
      ${employeeId}

      ORDER BY
      UploadedAt DESC

    `;

    return result.recordset;
  };
const getAllDocuments = async () => {

  const result = await sql.query`

    SELECT

      d.DocumentID,
      d.DocumentType,
      d.FileName,
      d.FilePath,
      d.UploadedAt,

      e.EmployeeID,
      e.EmployeeCode,
      e.FirstName,
      e.LastName,
      e.ProfilePhoto,

      dp.DepartmentName

    FROM Documents d

    INNER JOIN Employees e
      ON d.EmployeeID = e.EmployeeID

    LEFT JOIN Departments dp
      ON e.DepartmentID = dp.DepartmentID

    ORDER BY d.UploadedAt DESC

  `;

  return result.recordset;
};
module.exports = {
  uploadDocument,
  getDocuments,
  getAllDocuments
};