const express = require("express");

const {
  getUsers,
  getUser,
  updateUser,
  deleteUser,
} = require("./user.controller");

const verifyToken =
require("../../middleware/auth.middleware");

const authorize =
require("../../middleware/role.middleware");

const router = express.Router();

router.get(
  "/",
  verifyToken,
  authorize("Admin"),
  getUsers
);

router.get(
  "/:id",
  verifyToken,
  authorize("Admin"),
  getUser
);

router.put(
  "/:id",
  verifyToken,
  authorize("Admin"),
  updateUser
);

router.delete(
  "/:id",
  verifyToken,
  authorize("Admin"),
  deleteUser
);

module.exports = router;