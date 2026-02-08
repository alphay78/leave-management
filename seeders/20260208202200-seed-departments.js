// seeders/20260208202200-seed-departments.js
"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert("departments", [
      { name: "HR", createdAt: new Date(), updatedAt: new Date() },
      { name: "Engineering", createdAt: new Date(), updatedAt: new Date() },
      { name: "Finance", createdAt: new Date(), updatedAt: new Date() },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("departments", null, {});
  },
};
