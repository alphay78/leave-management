const { Department, Employee, LeaveRequest } = require("./models");

async function testORM() {
  const departments = await Department.findAll({
    include: {
      model: Employee,
      include: LeaveRequest,
    },
  });

  console.log(JSON.stringify(departments, null, 2));
}

testORM();
