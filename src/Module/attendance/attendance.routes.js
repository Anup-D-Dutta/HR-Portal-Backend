const express =
require("express");

const {
  checkIn,
  checkOut,
  getAttendance,
  getEmployeeAttendance
} = require(
"./attendance.controller"
);

const verifyToken =
require(
"../../middleware/auth.middleware"
);

const authorize =
require(
"../../middleware/role.middleware"
);

const router =
express.Router();

router.post(
  "/checkin",
  verifyToken,
  authorize(
    "Employee",
    "Manager",
    "HR",
    "Admin"
  ),
  checkIn
);

router.post(
  "/checkout",
  verifyToken,
  authorize(
    "Employee",
    "Manager",
    "HR",
    "Admin"
  ),
  checkOut
);

router.get(
  "/",
  verifyToken,
  authorize(
    "Admin",
    "HR",
    "Manager"
  ),
  getAttendance
);

router.get(
  "/employee/:employeeId",
  verifyToken,
  getEmployeeAttendance
);

module.exports = router;