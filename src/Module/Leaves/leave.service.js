// const { sql } =
// require("../../config/db");

// const applyLeave = async (
//   data
// ) => {

//   await sql.query`

//     INSERT INTO LeaveRequests
//     (
//       EmployeeID,
//       LeaveType,
//       StartDate,
//       EndDate,
//       Reason
//     )

//     VALUES
//     (
//       ${data.employeeId},
//       ${data.leaveType},
//       ${data.startDate},
//       ${data.endDate},
//       ${data.reason}
//     )

//   `;

//   return {
//     message:
//       "Leave applied successfully",
//   };
// };


const { sql } =
  require("../../config/db");

const applyLeave = async (data) => {

  // Insert leave request
  await sql.query`

    INSERT INTO LeaveRequests
    (
      EmployeeID,
      LeaveType,
      StartDate,
      EndDate,
      Reason
    )

    VALUES
    (
      ${data.employeeId},
      ${data.leaveType},
      ${data.startDate},
      ${data.endDate},
      ${data.reason}
    )

  `;

  // Get employee details
  const employeeResult =
    await sql.query`

      SELECT
        FirstName,
        LastName

      FROM Employees

      WHERE EmployeeID =
      ${data.employeeId}

    `;

  const employee =
    employeeResult.recordset[0];

  // Get all Admin users
  const adminResult =
    await sql.query`

      SELECT UserID

      FROM Users

      WHERE RoleID = 1

    `;

  // Send notification to every admin
  for (const admin of adminResult.recordset) {

    await sql.query`

      INSERT INTO Notifications
      (
        UserID,
        Title,
        Message
      )

      VALUES
      (
        ${admin.UserID},
        ${"Leave Request"},
        ${employee.FirstName} ${employee.LastName} applied for leave
      )

    `;

  }

  return {
    message: "Leave applied successfully",
  };
};

const getLeaves = async () => {

  const result =
    await sql.query`

      SELECT
        l.*,

        e.FirstName,
        e.LastName

      FROM LeaveRequests l

      INNER JOIN Employees e
      ON l.EmployeeID =
      e.EmployeeID

      ORDER BY
      l.AppliedAt DESC

    `;

  return result.recordset;
};

const getLeaveById =
  async (id) => {

    const result =
      await sql.query`

      SELECT *
      FROM LeaveRequests

      WHERE LeaveID =
      ${id}

    `;

    return result.recordset[0];
  };

const approveLeave =
  async (
    leaveId,
    approvedBy
  ) => {

    await sql.query`

    UPDATE LeaveRequests

    SET

      Status =
      'Approved',

      ApprovedBy =
      ${approvedBy},

      ApprovedAt =
      GETDATE()

    WHERE LeaveID =
    ${leaveId}

  `;

    return {
      message:
        "Leave approved successfully",
    };
  };

const rejectLeave =
  async (
    leaveId,
    approvedBy
  ) => {

    await sql.query`

    UPDATE LeaveRequests

    SET

      Status =
      'Rejected',

      ApprovedBy =
      ${approvedBy},

      ApprovedAt =
      GETDATE()

    WHERE LeaveID =
    ${leaveId}

  `;

    return {
      message:
        "Leave rejected successfully",
    };
  };

const getEmployeeLeaves = async (
  employeeId
) => {

  const result =
    await sql.query`

      SELECT *

      FROM LeaveRequests

      WHERE EmployeeID =
      ${employeeId}

      ORDER BY AppliedAt DESC

    `;

  return result.recordset;
};


module.exports = {
  applyLeave,
  getLeaves,
  getLeaveById,
  approveLeave,
  rejectLeave,
  getEmployeeLeaves
};