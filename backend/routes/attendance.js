const express = require("express");
const router = express.Router();
const {
  getAllAttendance,
  getAttendanceByEmployeeId,
  getAttendanceById,
  createAttendance,
  updateAttendance,
  deleteAttendance,
} = require("../controller/attendance");

router.get("/", getAllAttendance);
router.get("/employee/:employeeId", getAttendanceByEmployeeId);
router.get("/:id", getAttendanceById);
router.post("/", createAttendance);
router.put("/:id", updateAttendance);
router.delete("/:id", deleteAttendance);

module.exports = router;
