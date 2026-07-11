const { sql } = require("../../config/db");

const getAllUsers = async () => {

  const result = await sql.query`
    SELECT
      UserID,
      FullName,
      Email,
      Role,
      IsActive,
      CreatedAt
    FROM Users
    ORDER BY UserID DESC
  `;

  return result.recordset;
};

const getUserById = async (id) => {

  const result = await sql.query`
    SELECT
      UserID,
      FullName,
      Email,
      Role,
      IsActive,
      CreatedAt
    FROM Users
    WHERE UserID = ${id}
  `;

  return result.recordset[0];
};

const updateUser = async (
  id,
  data
) => {

  await sql.query`
    UPDATE Users
    SET
      FullName = ${data.fullName},
      Role = ${data.role},
      IsActive = ${data.isActive}
    WHERE UserID = ${id}
  `;

  return {
    message:
      "User updated successfully",
  };
};

const deleteUser = async (id) => {

  await sql.query`
    DELETE FROM Users
    WHERE UserID = ${id}
  `;

  return {
    message:
      "User deleted successfully",
  };
};

module.exports = {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
};