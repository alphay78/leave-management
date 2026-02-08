"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    // Get all department IDs
    const departments = await queryInterface.sequelize.query(
      `SELECT id FROM departments;`,
    );
    const deptRows = departments[0];

    // Now insert employees with valid department_id
    await queryInterface.bulkInsert("employees", [
      {
        full_name: "Alice Johnson",
        email: "alice@example.com",
        department_id: deptRows[0].id,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        full_name: "Bob Smith",
        email: "bob@example.com",
        department_id: deptRows[0].id,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        full_name: "Charlie Brown",
        email: "charlie@example.com",
        department_id: deptRows[1].id,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        full_name: "David Lee",
        email: "david@example.com",
        department_id: deptRows[1].id,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        full_name: "Eve Adams",
        email: "eve@example.com",
        department_id: deptRows[1].id,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        full_name: "Frank Miller",
        email: "frank@example.com",
        department_id: deptRows[2].id,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        full_name: "Grace Hall",
        email: "grace@example.com",
        department_id: deptRows[2].id,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        full_name: "Hank Green",
        email: "hank@example.com",
        department_id: deptRows[2].id,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        full_name: "Ivy White",
        email: "ivy@example.com",
        department_id: deptRows[2].id,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        full_name: "Jack Black",
        email: "jack@example.com",
        department_id: deptRows[0].id,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("employees", null, {});
  },
};
