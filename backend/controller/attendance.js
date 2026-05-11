const Attendance = require("../modals/Attendance");

exports.getAllAttendance = async (req, res) => {
  try {
    const attendanceRecords = await Attendance.getAll();
    res.status(200).json({ success: true, data: attendanceRecords });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getAttendanceByEmployeeId = async (req, res) => {
  try {
    const attendanceRecords = await Attendance.getByEmployeeId(req.params.employeeId);
    res.status(200).json({ success: true, data: attendanceRecords });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getAttendanceById = async (req, res) => {
  try {
    const attendanceRecord = await Attendance.getById(req.params.id);
    if (!attendanceRecord) {
      return res.status(404).json({ success: false, message: "Attendance record not found" });
    }
    res.status(200).json({ success: true, data: attendanceRecord });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.createAttendance = async (req, res) => {
  try {
    const { employee_id, attendance_date, status } = req.body;
    if (!employee_id || !attendance_date || !status) {
      return res.status(400).json({ success: false, message: "employee_id, attendance_date, and status are required" });
    }
    
    const result = await Attendance.create({ employee_id, attendance_date, status });
    res.status(201).json({ success: true, message: "Attendance created successfully", id: result.insertId });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
       return res.status(400).json({ success: false, message: "Attendance already marked for this employee on this date." });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateAttendance = async (req, res) => {
  try {
    const { status } = req.body;
    if (!status) {
      return res.status(400).json({ success: false, message: "status is required" });
    }
    const result = await Attendance.update(req.params.id, { status });
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: "Attendance record not found" });
    }
    res.status(200).json({ success: true, message: "Attendance updated successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteAttendance = async (req, res) => {
  try {
    const result = await Attendance.delete(req.params.id);
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: "Attendance record not found" });
    }
    res.status(200).json({ success: true, message: "Attendance deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
