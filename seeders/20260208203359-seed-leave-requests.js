"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("leave_requests", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      employee_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "employees", // use string table name!
          key: "id",
        },
        onDelete: "CASCADE",
      },
      start_date: {
        type: Sequelize.DATEONLY,
        allowNull: false,
      },
      end_date: {
        type: Sequelize.DATEONLY,
        allowNull: false,
      },
      status: {
        type: Sequelize.ENUM("pending", "approved", "rejected"),
        allowNull: false,
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("leave_requests");
  },
};
'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // Get all employee IDs
    const employees = await queryInterface.sequelize.query(
      `SELECT id FROM employees;`
    );
    const employeeRows = employees[0];

    if (employeeRows.length < 10) {
      throw new Error('You need at least 10 employees seeded before leave requests.');
    }

    // Create 15 leave requests
    const leaveRequests = [
      { employee_id: employeeRows[0].id, start_date: '2026-02-10', end_date: '2026-02-12', status: 'pending', createdAt: new Date(), updatedAt: new Date() },
      { employee_id: employeeRows[1].id, start_date: '2026-02-11', end_date: '2026-02-13', status: 'approved', createdAt: new Date(), updatedAt: new Date() },
      { employee_id: employeeRows[2].id, start_date: '2026-02-12', end_date: '2026-02-14', status: 'rejected', createdAt: new Date(), updatedAt: new Date() },
      { employee_id: employeeRows[3].id, start_date: '2026-02-13', end_date: '2026-02-15', status: 'pending', createdAt: new Date(), updatedAt: new Date() },
      { employee_id: employeeRows[4].id, start_date: '2026-02-14', end_date: '2026-02-16', status: 'approved', createdAt: new Date(), updatedAt: new Date() },
      { employee_id: employeeRows[5].id, start_date: '2026-02-15', end_date: '2026-02-17', status: 'rejected', createdAt: new Date(), updatedAt: new Date() },
      { employee_id: employeeRows[6].id, start_date: '2026-02-16', end_date: '2026-02-18', status: 'pending', createdAt: new Date(), updatedAt: new Date() },
      { employee_id: employeeRows[7].id, start_date: '2026-02-17', end_date: '2026-02-19', status: 'approved', createdAt: new Date(), updatedAt: new Date() },
      { employee_id: employeeRows[8].id, start_date: '2026-02-18', end_date: '2026-02-20', status: 'rejected', createdAt: new Date(), updatedAt: new Date() },
      { employee_id: employeeRows[9].id, start_date: '2026-02-19', end_date: '2026-02-21', status: 'pending', createdAt: new Date(), updatedAt: new Date() },
      // repeat some employees to reach 15 requests
      { employee_id: employeeRows[0].id, start_date: '2026-02-22', end_date: '2026-02-24', status: 'approved', createdAt: new Date(), updatedAt: new Date() },
      { employee_id: employeeRows[1].id, start_date: '2026-02-23', end_date: '2026-02-25', status: 'rejected', createdAt: new Date(), updatedAt: new Date() },
      { employee_id: employeeRows[2].id, start_date: '2026-02-24', end_date: '2026-02-26', status: 'pending', createdAt: new Date(), updatedAt: new Date() },
      { employee_id: employeeRows[3].id, start_date: '2026-02-25', end_date: '2026-02-27', status: 'approved', createdAt: new Date(), updatedAt: new Date() },
      { employee_id: employeeRows[4].id, start_date: '2026-02-26', end_date: '2026-02-28', status: 'rejected', createdAt: new Date(), updatedAt: new Date() },
    ];

    await queryInterface.bulkInsert('leave_requests', leaveRequests, {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('leave_requests', null, {});
  },
};
