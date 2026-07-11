const express =
require("express");

const {
  getRoles
} = require(
  "./role.controller"
);

const router =
express.Router();

router.get(
  "/",
  getRoles
);

module.exports =
router;