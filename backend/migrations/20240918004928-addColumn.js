"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    try {
      await queryInterface.addColumn("books", "bookFileName", {
        type: Sequelize.STRING,
        allowNull: true,
        unique: true,
      });
    } catch (error) {
      console.error("Migration error:", error);
      throw error;
    }
  },

  async down(queryInterface, Sequelize) {
    try {
      await queryInterface.addColumn("users", "username");
    } catch (error) {
      console.error("Rollback error:", error);
      throw error;
    }
  },
};
