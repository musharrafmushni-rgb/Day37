// controllers/attendance.controller.js

const Attendance = require("../models/attendance.model");

// ================= CHECK-IN =================
const checkIn = async (req, res) => {
  try {
    // 1. req.user-ல இருந்து studentId எடு (JWT token-ல இருந்து வரும்)
    const studentId = req.user.id;

    // 2. இன்றைய தேதி (day start & end) கணக்கிடு
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    // 3. இன்று ஏற்கனவே check-in பண்ணிருக்காங்களா check
    const existing = await Attendance.findOne({
      studentId,
      date: { $gte: today, $lt: tomorrow },
    });

    if (existing) {
      return res.status(400).json({
        success: false,
        message: "Already checked in today",
      });
    }

    // 4. தற்போதைய நேரம்
    const now = new Date();
    const checkInTime = now.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });

    // 5. 9:30 AM-க்கு மேல் இருந்தா "Late"
    const isLate = now.getHours() > 9 || (now.getHours() === 9 && now.getMinutes() > 30);
    const status = isLate ? "Late" : "Present";

    // 6. Save பண்ணு
    const attendance = await Attendance.create({
      studentId,
      date: now,
      checkIn: checkInTime,
      status,
    });

    return res.status(201).json({
      success: true,
      message: "Check-in successful",
      data: attendance,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

// ================= CHECK-OUT =================
const checkOut = async (req, res) => {
  try {
    const studentId = req.user.id;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    // 1. இன்றைய attendance record-ஐ கண்டுபிடி
    const attendance = await Attendance.findOne({
      studentId,
      date: { $gte: today, $lt: tomorrow },
    });

    if (!attendance) {
      return res.status(400).json({
        success: false,
        message: "No check-in found for today. Please check-in first.",
      });
    }

    if (attendance.checkOut) {
      return res.status(400).json({
        success: false,
        message: "Already checked out today",
      });
    }

    // 2. Check-out நேரம் update பண்ணு
    const now = new Date();
    attendance.checkOut = now.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
    await attendance.save();

    return res.status(200).json({
      success: true,
      message: "Check-out successful",
      data: attendance,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

// ================= VIEW ALL ATTENDANCE =================
const getAttendance = async (req, res) => {
  try {
    const records = await Attendance.find()
      .populate("studentId", "name email role")
      .sort({ date: -1 });

    return res.status(200).json({
      success: true,
      count: records.length,
      data: records,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

module.exports = { checkIn, checkOut, getAttendance };