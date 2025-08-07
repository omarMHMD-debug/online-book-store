'use strict';
const { default: sequelize } = require('../sequelize/database');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('users', 'uuid', {
      type: Sequelize.STRING,
      allowNull: false,
      unique:true,
      defaultValue:sequelize.fn('UUID')
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn('users', 'uuid');
  },
};
