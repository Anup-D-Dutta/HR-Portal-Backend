const { sql } =
  require("../../config/db");

const checkIn = async (employeeId) => {

  const now = new Date();

  // Indian time
  const indiaTime = new Date(
    now.toLocaleString("en-US", {
      timeZone: "Asia/Kolkata"
    })
  );

  const today = indiaTime
    .toISOString()
    .split("T")[0];

  const existing = await sql.query`

    SELECT *
    FROM Attendance

    WHERE EmployeeID = ${employeeId}
    AND AttendanceDate = ${today}

  `;

  if (existing.recordset.length) {
    throw new Error("Already checked in today");
  }

  // Office starts at 10:00 AM
  const officeStart = new Date(indiaTime);
  officeStart.setHours(10, 0, 0, 0);

  const status =
    indiaTime > officeStart
      ? "Late"
      : "Present";

  await sql.query`

    INSERT INTO Attendance
    (
      EmployeeID,
      AttendanceDate,
      CheckInTime,
      Status
    )

    VALUES
    (
      ${employeeId},
      ${today},
      ${indiaTime},
      ${status}
    )

  `;

  return {
    message: "Check-in successful"
  };

};

const checkOut =
  async (employeeId) => {

    const today =
      new Date()
        .toISOString()
        .split("T")[0];

    const attendance =
      await sql.query`

      SELECT *
      FROM Attendance

      WHERE EmployeeID =
      ${employeeId}

      AND AttendanceDate =
      ${today}

    `;

    const record =
      attendance.recordset[0];

    if (!record) {
      throw new Error(
        "Check-in not found"
      );
    }

    if (
      record.CheckOutTime
    ) {
      throw new Error(
        "Already checked out"
      );
    }

    await sql.query`

    UPDATE Attendance

    SET
      CheckOutTime =
      GETDATE(),

      WorkingHours =
      DATEDIFF
      (
        MINUTE,
        CheckInTime,
        GETDATE()
      ) / 60.0

    WHERE AttendanceID =
    ${record.AttendanceID}

  `;

    return {
      message:
        "Check-out successful"
    };
  };

const getAttendance = async () => {

  const result =
    await sql.query`

      SELECT

        a.*,

        e.EmployeeCode,
        e.FirstName,
        e.LastName,
        e.ProfilePhoto,

        d.DepartmentID,
        d.DepartmentName

      FROM Attendance a

      INNER JOIN Employees e
      ON a.EmployeeID = e.EmployeeID

      LEFT JOIN Departments d
      ON e.DepartmentID = d.DepartmentID

      ORDER BY
      a.AttendanceDate DESC

    `;

  return result.recordset;
};

const getEmployeeAttendance = async (employeeId) => {

  const result =
    await sql.query`

      SELECT

        a.*,

        e.EmployeeCode,
        e.FirstName,
        e.LastName,

        d.DepartmentID,
        d.DepartmentName

      FROM Attendance a

      INNER JOIN Employees e
      ON a.EmployeeID = e.EmployeeID

      LEFT JOIN Departments d
      ON e.DepartmentID = d.DepartmentID

      WHERE a.EmployeeID =
      ${employeeId}

      ORDER BY
      a.AttendanceDate DESC

    `;

  return result.recordset;
};

module.exports = {
  checkIn,
  checkOut,
  getAttendance,
  getEmployeeAttendance,
};