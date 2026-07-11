const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const rateLimit = require("express-rate-limit");

const authRoutes = require("./Module/auth/auth.routes");

const employeeRoutes = require("./Module/employees/employee.route");

const departmentRoutes = require("./Module/departments/department.routes");

const leaveRoutes = require("./Module/Leaves/leave.routes");

const payrollRoutes = require("./Module/Payroll/payroll.routes");

const attendanceRoutes = require("./Module/Attendance/attendance.routes");

const documentRoutes = require("./Module/documents/document.routes");

const notificationRoutes = require("./Module/notifications/notification.routes");

const userRoutes = require("./Module/users/user.routes");

const roleRoutes = require("./Module/roles/role.routes");

const path =
  require("path");

const app = express();

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));


app.use(express.json());

app.use("/api/auth", authRoutes);

app.use("/api/employees", employeeRoutes);

app.use("/api/departments", departmentRoutes);

app.use("/api/leaves",leaveRoutes);

app.use("/api/payrolls",payrollRoutes);

app.use("/api/attendance",attendanceRoutes);

const notFound =require("./middleware/notFound.middleware");

const errorHandler = require("./middleware/error.middleware");

app.use("/api/users", userRoutes);
app.use("/api/documents",documentRoutes);

app.use("/api/notifications",notificationRoutes);
app.use("/api/roles",roleRoutes);

app.use(
  "/uploads",
  express.static(
    path.join(__dirname, "uploads")
  )
);

// app.use(
//   "/uploads",
//   express.static(
//     path.join(__dirname, "src/uploads")
//   )
// );

app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
  })
);

app.use(notFound);

app.use(errorHandler);

module.exports = app;