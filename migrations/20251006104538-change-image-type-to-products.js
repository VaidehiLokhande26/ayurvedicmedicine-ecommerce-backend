'use strict';

import { DataTypes } from 'sequelize';

/** @type {import('sequelize-cli').Migration} */
export default  {
  async up (queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */

    // Modify the "image_url" column in the "products" table
    return queryInterface.changeColumn('products' , 'image_url',{
      //change the data type from STRING(limited length) to TEXT (for longer image URLs or base64 data)
      type:DataTypes.TEXT,
      //

      //ALLOw NULL values in this column
      allowNull: true,
    });
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
    // Reverts the column type back to STRING if 
    return queryInterface.changeColumn('products','image_url',{
      type: DataTypes.STRING,
      allowNull: true,
  })
  },
};
