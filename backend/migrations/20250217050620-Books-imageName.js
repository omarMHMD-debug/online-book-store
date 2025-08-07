'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.renameColumn("books", "bookImageName","imageName", {
      type: Sequelize.STRING,
      allowNull: true,
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.renameColumn("books", "bookImageName","imageName", {
      type: Sequelize.STRING,
      allowNull: true, // Change back to not null if needed
    });
  },
};;
