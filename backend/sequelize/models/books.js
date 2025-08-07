const Sequelize = require("sequelize");

const sequelize = require("../database.js");
const { v4: uuidv4 } = require("uuid");

const books = sequelize.define(
  "books",
  {
    id: {
      type: Sequelize.INTEGER,
      autoIncrement: true,
      allowNull: false,
      primaryKey: true,
      unique:true
    },
    title:{
      type:Sequelize.STRING,
      allowNull:false,
    },
    imageName: {
      type: Sequelize.STRING,
      allowNull: true,
    },
    numOfCopies: {
      type: Sequelize.INTEGER,
      allowNull: false,
    },
    ISBN: {
      type: Sequelize.INTEGER,
      allowNull: false,
    },
    author: {
      type: Sequelize.STRING,
      allowNull: false,
    },
    publisher: {
      type: Sequelize.STRING,
      allowNull: false,
    },
    summary: {
      type: Sequelize.STRING,
      allowNull: false,
    },
    uuid: {
      type: Sequelize.STRING,
      allowNull: false,
      uinque:true,
      defaultValue:uuidv4
    },
    category: {
      type: Sequelize.STRING,
      allowNull: false,
    },
    bookFileName:{
      type:Sequelize.STRING,
      allowNull:false,
      unique:true
    },
    target:{
      type:Sequelize.JSON,
      allowNull:false,
      unique:false
    }
  },
  {
    tableName: "books",
  }
);

module.exports = books;
