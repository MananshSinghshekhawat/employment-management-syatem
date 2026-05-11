const express = require("express");
const router = express.Router();
const holidayController = require("../controller/holiday");

router.get("/", holidayController.getAllHolidays);
router.get("/:id", holidayController.getHolidayById);
router.get("/type/:type", holidayController.getHolidaysByType);
router.post("/", holidayController.createHoliday);
router.put("/:id", holidayController.updateHoliday);
router.delete("/:id", holidayController.deleteHoliday);

module.exports = router;
