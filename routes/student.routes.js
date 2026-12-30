// routes/student.routes.js

const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/auth.middleware");
const authorizeRoles = require("../middleware/role.middleware");

// GET — எல்லாரும் பார்க்கலாம் (Admin, Trainer, Student)
router.get("/", authMiddleware, (req, res) => {
  res.status(200).json({
    success: true,
    message: "Access granted",
    user: req.user,
  });
});

// POST — Admin, Trainer மட்டும்
router.post("/", authMiddleware, authorizeRoles("Admin", "Trainer"), (req, res) => {
  res.status(200).json({
    success: true,
    message: "Student created successfully",
  });
});

// PUT — Admin, Trainer மட்டும்
router.put("/:id", authMiddleware, authorizeRoles("Admin", "Trainer"), (req, res) => {
  res.status(200).json({
    success: true,
    message: "Student updated successfully",
  });
});

// DELETE — Admin மட்டும்
router.delete("/:id", authMiddleware, authorizeRoles("Admin"), (req, res) => {
  res.status(200).json({
    success: true,
    message: "Student deleted successfully",
  });
});

module.exports = router;