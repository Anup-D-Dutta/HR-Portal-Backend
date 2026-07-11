// const sql = require("mssql");
// const env = require('./env')
// require("dotenv").config();

// // const config = {
// //   user: process.env.DB_USER,
// //   password: process.env.DB_PASSWORD,
// //   server: process.env.DB_SERVER,
// //   database: process.env.DB_DATABASE,

// //   options: {
// //     encrypt: false,
// //     trustServerCertificate: true,
// //   },
// // };

// // const connectDB = async () => {
// //   try {
// //     await sql.connect(config);
// //     console.log("SQL Server Connected");
// //   } catch (err) {
// //     console.log(err,"Abcd");
// //   }
// // };

// const dbConfig = {
//   // user: process.env.DB_USER,
//   // password: process.env.DB_PASSWORD,
//   // server: process.env.DB_SERVER,
//   // database: process.env.DB_DATABASE,
//   user: env.db.user,
//   password: env.db.password,
//   server: env.db.server,
//   database: env.db.server,


//   pool: {
//     max: 10,
//     min: 0,
//     IdleTimeoutMillis: 30000,
//   },

//   options: {
//     encrypt: false,
//     trustServerCertificate: true,
//   },

// }

// let pool;

// const connectDB = async () => {
//   try {
//     await sql.connect(dbConfig);

//     console.log("SQL Server Connected");

//     return pool;
//   } catch (error) {
//     console.error(error.message);
//   };
// }
// module.exports = {
//   sql,
//   connectDB,
//   getPool: () => pool,
// };

// // module.exports = { sql, connectDB };

const sql = require("mssql");
const env = require("./env");

let pool;

const dbConfig = {
  user: env.db.user,
  password: env.db.password,
  server: env.db.server,
  database: env.db.database,

  pool: {
    max: 10,
    min: 0,
    idleTimeoutMillis: 30000,
  },

  options: {
    encrypt: false,
    trustServerCertificate: true,
  },
};

const connectDB = async () => {
  try {
    pool = await sql.connect(dbConfig);

    console.log("SQL Server Connected");

    return pool;
  } catch (error) {
    console.error("DB Connection Error:", error);
  }
};

module.exports = {
  sql,
  connectDB,
  getPool: () => pool,
};