'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    try {
      await queryInterface.addColumn('books', 'target', {
        type: Sequelize.JSON,
        allowNull: false,
        unique: false,
      });
    } catch (error) {
      console.error('Migration error:', error);
      throw error;
    }
  },

  async down(queryInterface, Sequelize) {
    try {
      await queryInterface.removeColumn('books', 'targeting');
    } catch (error) {
      console.error('Rollback error:', error);
      throw error;
    }
  },
};
