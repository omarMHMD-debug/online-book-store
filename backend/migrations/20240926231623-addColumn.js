'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    try {
      await queryInterface.addColumn("books", "title", {
        type: Sequelize.STRING,
        allowNull: false,
        unique: false,
      });
    } catch (error) {
      console.error("Migration error:", error);
      throw error;
    }
  },

  async down(queryInterface, Sequelize) {
    try {
      await queryInterface.addColumn("books", "title");
    } catch (error) {
      console.error("Rollback error:", error);
      throw error;
    }
  },
};
