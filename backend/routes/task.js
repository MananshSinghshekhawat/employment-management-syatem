const express = require("express");
const router = express.Router();
const {
  getAllTasks,
  getTasksByEmployeeId,
  getTaskById,
  createTask,
  updateTask,
  updateTaskStatus,
  deleteTask,
} = require("../controller/task");

router.get("/", getAllTasks);
router.get("/employee/:employeeId", getTasksByEmployeeId);
router.get("/:id", getTaskById);
router.post("/", createTask);
router.put("/:id", updateTask);
router.patch("/:id/status", updateTaskStatus);
router.delete("/:id", deleteTask);

module.exports = router;
