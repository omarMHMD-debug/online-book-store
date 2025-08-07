'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    try {
      await queryInterface.addColumn('users', 'status', {
        type: Sequelize.INTEGER,
        allowNull: false,
        default:1
        
      });
    } catch (error) {
      console.error('Migration error:', error);
      throw error;
    }
  },

  async down(queryInterface, Sequelize) {
    try {
      await queryInterface.removeColumn('users', 'status');
    } catch (error) {
      console.error('Rollback error:', error);
      throw error;
    }
  },
};
