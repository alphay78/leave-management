const express = require("express");
const router = express.Router();
const { Employee, Department, LeaveRequest } = require("../models");

// GET /employees
router.get("/", async (req, res) => {
  try {
    const employees = await Employee.findAll({
      include: [Department, LeaveRequest],
    });
    res.json(employees);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

module.exports = router;
