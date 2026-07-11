const express =
require("express");

const {
  generatePayroll,
  getPayrolls
} = require(
  "./payroll.controller"
);



const verifyToken =
require("../../middleware/auth.middleware");

const authorize =
require("../../middleware/role.middleware");

const {
  getEmployeePayrolls
} = require(
  "./payroll.controller"
);

const router =
express.Router();

router.post(
  "/",
  verifyToken,
  authorize(
    "Admin",
    "HR"
  ),
  generatePayroll
);

router.get(
  "/",
  verifyToken,
  authorize(
    "Admin",
    "HR"
  ),
  getPayrolls
);

router.get(
  "/employee/:employeeId",
  verifyToken,
  getEmployeePayrolls
);

module.exports = router;