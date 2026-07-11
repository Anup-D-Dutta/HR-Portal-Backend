const { sql } =
require("../../config/db");

const getRoles =
async () => {

  const result =
    await sql.query`

      SELECT
        RoleID,
        RoleName

      FROM Roles

      ORDER BY RoleName

    `;

  return result.recordset;
};

module.exports = {
  getRoles
};