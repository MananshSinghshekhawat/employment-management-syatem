const express = require("express");
const router = express.Router();
const leaveRequestController = require("../controller/leaveRequest");

router.get("/", leaveRequestController.getAllLeaveRequests);
router.get("/:id", leaveRequestController.getLeaveRequestById);
router.get("/employee/:employeeId", leaveRequestController.getLeaveRequestsByEmployeeId);
router.post("/", leaveRequestController.createLeaveRequest);
router.put("/:id", leaveRequestController.updateLeaveRequest);
router.patch("/:id/status", leaveRequestController.updateLeaveRequestStatus);
router.delete("/:id", leaveRequestController.deleteLeaveRequest);

module.exports = router;
