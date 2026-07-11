const express =
  require("express");

const {
  createDepartment,
  getDepartments,
  getDepartmentById,
  updateDepartment,
  deleteDepartment
} = require(
  "./department.controller"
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
    "Admin",
    "HR"
  ),
  createDepartment
);

router.get(
  "/",
  verifyToken,
  authorize(
    "Admin",
    "HR",
    "Manager"
  ),
  getDepartments
);

router.get(
  "/:id",
  verifyToken,
  authorize(
    "Admin",
    "HR",
    "Manager"
  ),
  getDepartmentById
);


router.put(
  "/:id",
  updateDepartment
);

router.delete(
  "/:id",
  deleteDepartment
);

module.exports = router;