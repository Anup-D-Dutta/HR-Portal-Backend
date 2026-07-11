const { sql } =
require("../../config/db");

const generatePayroll =
async (data) => {

  const netSalary =
      data.basicSalary +
      data.allowance +
      data.bonus -
      data.deduction -
      data.tax;

  await sql.query`

    INSERT INTO Payrolls
    (
      EmployeeID,
      PayMonth,
      PayYear,
      BasicSalary,
      Allowance,
      Bonus,
      Deduction,
      Tax,
      NetSalary
    )

    VALUES
    (
      ${data.employeeId},
      ${data.payMonth},
      ${data.payYear},
      ${data.basicSalary},
      ${data.allowance},
      ${data.bonus},
      ${data.deduction},
      ${data.tax},
      ${netSalary}
    )

  `;

  return {
    message:
      "Payroll generated",
    netSalary
  };
};

const getPayrolls =
async () => {

  const result =
    await sql.query`

      SELECT
        p.*,

        e.EmployeeCode,

        e.FirstName,

        e.LastName

      FROM Payrolls p

      INNER JOIN Employees e

      ON p.EmployeeID =
      e.EmployeeID

      ORDER BY
      p.CreatedAt DESC

    `;

  return result.recordset;
};

const getPayrollById =
async (id) => {

  const result =
    await sql.query`

      SELECT *
      FROM Payrolls

      WHERE PayrollID =
      ${id}

    `;

  return result.recordset[0];
};

const getPayrollsByEmployeeId =
async (employeeId) => {

  const result =
    await sql.query`

      SELECT *
      FROM Payrolls

      WHERE EmployeeID =
      ${employeeId}

      ORDER BY
      CreatedAt DESC

    `;

  return result.recordset;
};


module.exports = {
  generatePayroll,
  getPayrolls,
  getPayrollById,
  getPayrollsByEmployeeId
};