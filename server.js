// const express = require("express");
// const cors = require("cors");
// require("dotenv").config();

// const { connectDB } = require("./src/config/db");

// const employeeRoutes =
//   require("./src/Module/employee/employee.route");

// const app = express();

// app.use(cors());

// app.use(express.json());

// connectDB();

// app.use("/employees", employeeRoutes);

// app.listen(process.env.PORT, () => {
//   console.log(
//     `Server Running on Port ${process.env.PORT}`
//   );
// });

const app = require("./src/app");

const env = require("./src/config/env");

const { connectDB } = require("./src/config/db");

const createUploadFolders =
require(
"./src/utils/createUploadFolders"
);


const startServer = async () => {
  try {

    await connectDB();
    createUploadFolders();

    app.listen(env.port, () => {
      console.log(
        `Server running on port ${env.port}`
      );
    });

  } catch (error) {

    console.error(error);

    process.exit(1);

  }
};

startServer();