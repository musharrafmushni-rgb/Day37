// routes/attendance.routes.js

const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/auth.middleware");
const { checkIn, checkOut, getAttendance } = require("../controllers/attendance.controller");

// எல்லா routes-க்கும் JWT authentication தேவை
router.post("/checkin", authMiddleware, checkIn);
router.post("/checkout", authMiddleware, checkOut);
router.get("/", authMiddleware, getAttendance);

module.exports = router;