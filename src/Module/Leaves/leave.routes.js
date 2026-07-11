const express =
require("express");

const {
  applyLeave,
  getLeaves,
  approveLeave,
  rejectLeave,
  getEmployeeLeaves
} = require(
  "./leave.controller"
);


const verifyToken =
require("../../middleware/auth.middleware");

const authorize =
require("../../middleware/role.middleware");

const router =
express.Router();

router.post(
  "/",
  verifyToken,
  authorize(
    "Employee",
    "Manager",
    "HR",
    "Admin"
  ),
  applyLeave
);

router.get(
  "/",
  verifyToken,
  authorize(
    "Manager",
    "HR",
    "Admin"
  ),
  getLeaves
);

router.put(
  "/approve/:id",
  verifyToken,
  authorize(
    "Manager",
    "HR",
    "Admin"
  ),
  approveLeave
);

router.put(
  "/reject/:id",
  verifyToken,
  authorize(
    "Manager",
    "HR",
    "Admin"
  ),
  rejectLeave
);

router.get(
  "/employee/:employeeId",
  verifyToken,
  getEmployeeLeaves
);

module.exports = router;