const LeaveRequest = require("../modals/LeaveRequest");

exports.getAllLeaveRequests = async (req, res) => {
  try {
    const leaves = await LeaveRequest.getAll();
    res.status(200).json({ success: true, data: leaves });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getLeaveRequestsByEmployeeId = async (req, res) => {
  try {
    const leaves = await LeaveRequest.getByEmployeeId(req.params.employeeId);
    res.status(200).json({ success: true, data: leaves });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getLeaveRequestById = async (req, res) => {
  try {
    const leave = await LeaveRequest.getById(req.params.id);
    if (!leave) {
      return res.status(404).json({ success: false, message: "Leave request not found" });
    }
    res.status(200).json({ success: true, data: leave });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.createLeaveRequest = async (req, res) => {
  try {
    const { employee_id, leave_type, start_date, end_date, reason, status } = req.body;
    if (!employee_id || !leave_type || !start_date || !end_date) {
      return res.status(400).json({ success: false, message: "employee_id, leave_type, start_date, and end_date are required" });
    }
    
    const result = await LeaveRequest.create({ employee_id, leave_type, start_date, end_date, reason, status });
    res.status(201).json({ success: true, message: "Leave request created successfully", id: result.insertId });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateLeaveRequest = async (req, res) => {
  try {
    const { leave_type, start_date, end_date, reason, status } = req.body;
    if (!leave_type || !start_date || !end_date || !status) {
      return res.status(400).json({ success: false, message: "leave_type, start_date, end_date, and status are required" });
    }
    const result = await LeaveRequest.update(req.params.id, { leave_type, start_date, end_date, reason, status });
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: "Leave request not found" });
    }
    res.status(200).json({ success: true, message: "Leave request updated successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateLeaveRequestStatus = async (req, res) => {
  try {
    const { status } = req.body;
    if (!status) {
      return res.status(400).json({ success: false, message: "status is required" });
    }
    const result = await LeaveRequest.updateStatus(req.params.id, status);
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: "Leave request not found" });
    }
    res.status(200).json({ success: true, message: "Leave request status updated successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteLeaveRequest = async (req, res) => {
  try {
    const result = await LeaveRequest.delete(req.params.id);
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: "Leave request not found" });
    }
    res.status(200).json({ success: true, message: "Leave request deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
