const express =
require("express");

const {
  createNotification,
  getMyNotifications,
  markAsRead
} = require(
"./notification.controller"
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
  "/",
  verifyToken,
  authorize(
    "Admin",
    "HR"
  ),
  createNotification
);

router.get(
  "/my",
  verifyToken,
  getMyNotifications
);

router.put(
  "/read/:id",
  verifyToken,
  markAsRead
);

module.exports = router;