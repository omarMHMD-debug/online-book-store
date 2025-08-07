'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    try {
      await queryInterface.addColumn('users', 'gender', {
        type: Sequelize.ENUM('male','female'),
        allowNull: false,
        
      });
    } catch (error) {
      console.error('Migration error:', error);
      throw error;
    }
  },

  async down(queryInterface, Sequelize) {
    try {
      await queryInterface.removeColumn('users', 'gender');
    } catch (error) {
      console.error('Rollback error:', error);
      throw error;
    }
  },
};
