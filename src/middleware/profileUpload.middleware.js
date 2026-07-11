const multer = require("multer");

const storage =
  multer.diskStorage({

    destination:
    (req,file,cb) => {

      cb(
        null,
        "src/uploads/profile"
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

  const allowedTypes = [

    "image/jpeg",

    "image/jpg",

    "image/png"

  ];

  if (
    allowedTypes.includes(
      file.mimetype
    )
  ) {

    cb(null,true);

  } else {

    cb(
      new Error(
        "Only JPG and PNG allowed"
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
    2 * 1024 * 1024
  }

});