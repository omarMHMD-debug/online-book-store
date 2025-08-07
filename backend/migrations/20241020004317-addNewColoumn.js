'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    try {
      await queryInterface.addColumn('users', 'role', {
        type: Sequelize.ENUM('admin','user','guest'),
        allowNull: false,
        
      });
    } catch (error) {
      console.error('Migration error:', error);
      throw error;
    }
  },

  async down(queryInterface, Sequelize) {
    try {
      await queryInterface.removeColumn('users', 'role');
    } catch (error) {
      console.error('Rollback error:', error);
      throw error;
    }
  },
};
