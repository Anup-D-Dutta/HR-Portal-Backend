const multer = require("multer");
const path = require("path");

const storage =
  multer.diskStorage({

    destination:
    (req,file,cb) => {

      cb(
        null,
        "src/uploads/documents"
      );

    },

    filename:
    (req,file,cb) => {

      const uniqueName =
        Date.now() +
        "-" +
        file.originalname;

      cb(
        null,
        uniqueName
      );

    }
  });

const fileFilter =
(req,file,cb) => {

  const allowedTypes =
  [
    "application/pdf",

    "image/jpeg",

    "image/png"
  ];

  if(
    allowedTypes.includes(
      file.mimetype
    )
  ){
    cb(null,true);
  } else {
    cb(
      new Error(
        "Only PDF, JPG, PNG allowed"
      )
    );
  }
};

module.exports =
multer({
  storage,
  fileFilter,
  limits:{
    fileSize:
    5 * 1024 * 1024
  }
});