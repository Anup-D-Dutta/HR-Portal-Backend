const express = require('express');

const router = express.Router();

const {
  getEmployees,
  addEmployee,
  editEmployee,
  deleteEmployee,
  getEmployeeProfile,
  updateProfilePhoto
} = require('./employee.controller')

const verifyToken =
  require("../../middleware/auth.middleware");

const profileUpload =
  require("../../middleware/profileUpload.middleware");

router.put(
  "/profile-photo",
  verifyToken,
  profileUpload.single("profilePhoto"),
  updateProfilePhoto
);


router.get('/', getEmployees);
router.post('/', addEmployee);
router.put('/:id', editEmployee);
router.delete('/:id', deleteEmployee);
router.get("/profile/:userId", getEmployeeProfile);

module.exports = router;