"use strict";
const { default: sequelize } = require('../sequelize/database');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.changeColumn("users", "uuid", {
      type: Sequelize.STRING,
      allowNull: true,
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.changeColumn("users", "uuid", {
      type: Sequelize.STRING,
      allowNull: false, // Change back to not null if needed
    });
  },
};
