const express = require("express");
const router = express.Router();
const {
  loginUser,
  getLoginHistory,
  logoutUser,
} = require("../controller/login");

router.post("/", loginUser);
router.get("/history", getLoginHistory);
router.post("/logout", logoutUser);

module.exports = router;
