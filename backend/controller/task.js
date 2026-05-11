const Task = require("../modals/Task");

exports.getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.getAll();
    res.status(200).json({ success: true, data: tasks });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getTasksByEmployeeId = async (req, res) => {
  try {
    const tasks = await Task.getByEmployeeId(req.params.employeeId);
    res.status(200).json({ success: true, data: tasks });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getTaskById = async (req, res) => {
  try {
    const task = await Task.getById(req.params.id);
    if (!task) {
      return res.status(404).json({ success: false, message: "Task not found" });
    }
    res.status(200).json({ success: true, data: task });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.createTask = async (req, res) => {
  try {
    const { employee_id, task_name, task_date, status } = req.body;
    if (!employee_id || !task_name || !task_date) {
      return res.status(400).json({ success: false, message: "employee_id, task_name, and task_date are required" });
    }
    
    const result = await Task.create({ employee_id, task_name, task_date, status });
    res.status(201).json({ success: true, message: "Task created successfully", id: result.insertId });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateTask = async (req, res) => {
  try {
    const { task_name, task_date, status } = req.body;
    if (!task_name || !task_date || !status) {
      return res.status(400).json({ success: false, message: "task_name, task_date, and status are required" });
    }
    const result = await Task.update(req.params.id, { task_name, task_date, status });
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: "Task not found" });
    }
    res.status(200).json({ success: true, message: "Task updated successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateTaskStatus = async (req, res) => {
  try {
    const { status } = req.body;
    if (!status) {
      return res.status(400).json({ success: false, message: "status is required" });
    }
    const result = await Task.updateStatus(req.params.id, status);
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: "Task not found" });
    }
    res.status(200).json({ success: true, message: "Task status updated successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteTask = async (req, res) => {
  try {
    const result = await Task.delete(req.params.id);
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: "Task not found" });
    }
    res.status(200).json({ success: true, message: "Task deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
