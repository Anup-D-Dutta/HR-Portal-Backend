const { sql } =
require("../../config/db");

const createDepartment =
async (data) => {

  const existing =
    await sql.query`

      SELECT DepartmentID

      FROM Departments

      WHERE DepartmentName =
      ${data.departmentName}

    `;

  if (
    existing.recordset.length
  ) {
    throw new Error(
      "Department already exists"
    );
  }

  await sql.query`

    INSERT INTO Departments
    (
      DepartmentName,
      Description,
      Status,
      ManagerID
    )

    VALUES
    (
      ${data.departmentName},
      ${data.description},
      ${data.status || "Active"},
      ${data.managerID || null}
    )

  `;

  return {
    message:
      "Department created successfully",
  };
};

const getDepartments =
async () => {

  const result =
    await sql.query`

      SELECT

        d.DepartmentID,
        d.DepartmentName,
        d.Description,
        d.Status,
        d.CreatedAt,
        d.ManagerID,

        e.FirstName,
        e.LastName,

        COUNT(emp.EmployeeID)
        AS TotalEmployees

      FROM Departments d

      LEFT JOIN Employees e
      ON d.ManagerID=
      e.EmployeeID

      LEFT JOIN Employees emp
      ON d.DepartmentID =
      emp.DepartmentID

      GROUP BY

        d.DepartmentID,
        d.DepartmentName,
        d.Description,
        d.Status,
        d.CreatedAt,
        d.ManagerID,
        e.FirstName,
        e.LastName

      ORDER BY
      d.DepartmentID DESC

    `;

  return result.recordset;
};

const getDepartmentById =
async (id) => {

  const result =
    await sql.query`

      SELECT

        d.*,

        e.FirstName,
        e.LastName,

        COUNT(emp.EmployeeID)
        AS TotalEmployees

      FROM Departments d

      LEFT JOIN Employees e
      ON d.ManagerID =
      e.EmployeeID

      LEFT JOIN Employees emp
      ON d.DepartmentID =
      emp.DepartmentID

      WHERE d.DepartmentID =
      ${id}

      GROUP BY

        d.DepartmentID,
        d.DepartmentName,
        d.Description,
        d.Status,
        d.CreatedAt,
        d.ManagerID,
        e.FirstName,
        e.LastName

    `;

  return result.recordset[0];
};

const updateDepartment =
async (id, data) => {

  await sql.query`

    UPDATE Departments

    SET

      DepartmentName =
      ${data.departmentName},

      Description =
      ${data.description},

      Status =
      ${data.status},

      ManagerID =
      ${data.managerID || null}

    WHERE DepartmentID =
    ${id}

  `;

  return {
    message:
      "Department updated successfully",
  };
};

const deleteDepartment =
async (id) => {

  const employeeCheck =
    await sql.query`

      SELECT EmployeeID

      FROM Employees

      WHERE DepartmentID =
      ${id}

    `;

  if (
    employeeCheck.recordset.length > 0
  ) {

    throw new Error(
      "Cannot delete department. Employees are assigned to it."
    );

  }

  await sql.query`

    DELETE FROM Departments

    WHERE DepartmentID =
    ${id}

  `;

  return {
    message:
      "Department deleted successfully",
  };
};

module.exports = {
  createDepartment,
  getDepartments,
  getDepartmentById,
  updateDepartment,
  deleteDepartment,
};