'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.changeColumn("books", "bookFileName", {
      type: Sequelize.STRING,
      allowNull: false,
    });
    await queryInterface.changeColumn("books", "bookImageName", {
      type: Sequelize.STRING,
      allowNull: true,
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.changeColumn("books", "bookFileName", {
      type: Sequelize.STRING,
      allowNull: true,
    });
    await queryInterface.changeColumn("books", "bookImageName", {
      type: Sequelize.STRING,
      allowNull: true,
    });
  },
};
