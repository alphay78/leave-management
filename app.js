// app.js
const express = require("express");
const { Employee, Department, LeaveRequest } = require("./models");
const app = express();

app.get("/employees", async (req, res) => {
  const employees = await Employee.findAll({
    include: [Department, LeaveRequest],
  });
  res.json(employees);
});

app.listen(3000, () => console.log("Server running on port 3000"));
