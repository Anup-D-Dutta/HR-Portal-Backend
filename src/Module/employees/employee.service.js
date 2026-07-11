const bcrypt = require("bcrypt");
const { sql } = require("../../config/db");
const generatePassword =
  require("../../utils/generatePassword");

const sendEmail =
  require("../../config/sendEmail");



const createEmployee = async (data) => {

  console.log("Employee Data:", data);

  const tempPassword =
    generatePassword();

  const passwordHash =
    await bcrypt.hash(
      tempPassword,
      10
    );

  // Employee RoleID
  const employeeRoleId = 3;

  const userResult =
    await sql.query`

        INSERT INTO Users
        (
          Username,
          Email,
          PasswordHash,
          RoleID,
          IsFirstLogin
        )

        OUTPUT INSERTED.UserID

        VALUES
        (
          ${data.employeeCode},
          ${data.personalEmail},
          ${passwordHash},
          ${employeeRoleId},
          1
        )

      `;

  const userId =
    userResult.recordset[0].UserID;

  await sql.query`

  INSERT INTO Employees
  (
    UserID,
    EmployeeCode,
    FirstName,
    MiddleName,
    LastName,
    Gender,
    DateOfBirth,
    Phone,
    AlternatePhone,
    PersonalEmail,
    CurrentAddress,
    PermanentAddress,
    DepartmentID,
    RoleID,
    ManagerID,
    Designation,
    EmploymentType,
    JoinDate,
    Status
  )

  VALUES
  (
    ${userId},
    ${data.employeeCode},
    ${data.firstName},
    ${data.middleName},
    ${data.lastName},
    ${data.gender},
    ${data.dateOfBirth},
    ${data.phone},
    ${data.alternatePhone},
    ${data.personalEmail},
    ${data.currentAddress},
    ${data.permanentAddress},
    ${data.departmentID},
    ${data.roleID},
    ${data.managerID || null},
    ${data.designation},
    ${data.employmentType},
    ${data.joinDate},
    ${data.status}
  )

  `;

  console.log("Employee Email:", data.personalEmail);
  console.log("Employee Data:", data);


  await sendEmail(
    data.personalEmail,
    "HR Portal Login Credentials",
    `
        <h2>Welcome to HR Portal</h2>

        <p>Your account has been created.</p>

        <p>
          <b>Employee Code:</b>
          ${data.employeeCode}
        </p>

        <p>
          <b>Email:</b>
          ${data.personalEmail}
        </p>

        <p>
          <b>Temporary Password:</b>
          ${tempPassword}
        </p>

        <p>
          Please login and set your
          permanent password.
        </p>
      `
  );

  return {
    message:
      "Employee created successfully"
  };

};

const getEmployees =
  async () => {

    const result =
      await sql.query`

        SELECT *
        FROM Employees

        ORDER BY
        EmployeeID DESC

      `;

    return result.recordset;
  };

const getEmployeeById =
  async (id) => {

    const result =
      await sql.query`

        SELECT *
        FROM Employees

        WHERE EmployeeID = ${id}

      `;

    return result.recordset[0];
  };

const updateEmployee = async (id, data) => {

  // Update Employees table
  await sql.query`

    UPDATE Employees
SET
    FirstName = ${data.firstName},
    MiddleName = ${data.middleName},
    LastName = ${data.lastName},
    Gender = ${data.gender},
    DateOfBirth = ${data.dateOfBirth || null},
    Phone = ${data.phone},
    AlternatePhone = ${data.alternatePhone},
    PersonalEmail = ${data.personalEmail},
    CurrentAddress = ${data.currentAddress},
    PermanentAddress = ${data.permanentAddress},
    DepartmentID = ${data.departmentID || null},
    RoleID = ${data.roleID || null},
    ManagerID = ${data.managerID || null},
    Designation = ${data.designation},
    EmploymentType = ${data.employmentType},
    JoinDate = ${data.joinDate || null},
    Status = ${data.status}
WHERE EmployeeID = ${id}


  `;

  // Update Users table role also
  await sql.query`

    UPDATE Users

    SET RoleID = ${data.roleID}

    WHERE UserID = (
      SELECT UserID
      FROM Employees
      WHERE EmployeeID = ${id}
    )

  `;

  return {
    message: "Employee updated successfully"
  };
};

const deleteEmployee =
  async (id) => {

    await sql.query`

      DELETE FROM Employees

      WHERE EmployeeID = ${id}

    `;

    return {
      message:
        "Employee deleted successfully",
    };
  };

const getEmployeeProfile = async (userId) => {

  const result = await sql.query`

      SELECT *
      FROM Employees
      WHERE UserID = ${userId}

    `;

  return result.recordset[0];
};

module.exports = {
  createEmployee,
  getEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
  getEmployeeProfile,
};