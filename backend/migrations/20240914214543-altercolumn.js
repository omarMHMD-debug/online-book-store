"use strict";
const { default: sequelize } = require('../sequelize/database');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Rename the first column
    await queryInterface.renameColumn("books", "noOfCopies", "numOfCopies");
    
    // Rename the second column
    await queryInterface.renameColumn("books", "version", "category");
  },

  async down(queryInterface, Sequelize) {
    // Revert the first column back to its original name
    await queryInterface.renameColumn("books", "noOfCopies", "numOfCopies");
    
    // Revert the second column back to its original name
    await queryInterface.renameColumn("books", "category", "version");
  },
};
