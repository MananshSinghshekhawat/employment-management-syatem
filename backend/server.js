const express = require("express");
const cors = require("cors");

const logger = require("./middleware/logger");
const errorHandler = require("./middleware/errorHandler");

const employeeRoutes = require("./routes/employee");
const signupRoutes = require("./routes/signup");
const loginRoutes = require("./routes/login");
const attendanceRoutes = require("./routes/attendance");
const taskRoutes = require("./routes/task");
const leaveRequestRoutes = require("./routes/leaveRequest");
const holidayRoutes = require("./routes/holiday");

const pool = require("./modals/database");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(logger);

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Employee Management System API is running",
    endpoints: {
      employees: "/api/employees",
      signup: "/api/signup",
      login: "/api/login",
      attendance: "/api/attendance",
      task: "/api/task",
      leaveRequests: "/api/leave-requests",
      holidays: "/api/holidays",
    },
  });
});

app.use("/api/employees", employeeRoutes);
app.use("/api/signup", signupRoutes);
app.use("/api/login", loginRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use("/api/task", taskRoutes);
app.use("/api/leave-requests", leaveRequestRoutes);
app.use("/api/holidays", holidayRoutes);

app.use("/{*path}", (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`,
  });
});

app.use(errorHandler);

const startServer = async () => {
  try {
    const connection = await pool.getConnection();
    console.log("MySQL Database connected successfully");
    connection.release();

    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to connect to MySQL:", error.message);
    process.exit(1);
  }
};

startServer();
