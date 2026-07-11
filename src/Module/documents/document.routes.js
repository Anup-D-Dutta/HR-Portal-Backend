const express =
require("express");

const {
  uploadDocument,
  getDocuments,
  getAllDocuments
} = require(
  "./document.controller"
);

const verifyToken =
require(
"../../middleware/auth.middleware"
);

const upload =
require(
"../../middleware/upload.middleware"
);


const router =
express.Router();

router.post(
  "/upload",
  verifyToken,
  upload.single("file"),
  uploadDocument
);

router.get(
  "/my",
  verifyToken,
  getDocuments
);

router.get(
  "/",
  verifyToken,
  getAllDocuments
);

module.exports = router;