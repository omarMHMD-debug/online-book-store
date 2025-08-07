'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Rename the first column
    await queryInterface.renameColumn("books", "version", "category");
    
    // Rename the second column
  },

  async down(queryInterface, Sequelize) {
    // Revert the first column back to its original name
    
    // Revert the second column back to its original name
    await queryInterface.renameColumn("books", "category", "version");
  },
};
