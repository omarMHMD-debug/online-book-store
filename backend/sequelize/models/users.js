const Sequelize = require("sequelize");

const sequelize = require("../database.js");

const users = sequelize.define(
  "users",
  {
    id: {
      type: Sequelize.INTEGER,
      autoIncrement: true,
      allowNull: false,
      primaryKey: true,
    },
    fName: {
      type: Sequelize.STRING,
      allowNull: false,
    },
    lName: {
      type: Sequelize.STRING,
      allowNull: false,
    },
    password: {
      type: Sequelize.STRING,
      allowNull: false,
    },
    mPhone: {
      type: Sequelize.STRING,
      allowNull: false,
    },
    email: {
      type: Sequelize.STRING,
      allowNull: false,
    },
    imageName: {
      type: Sequelize.STRING,
      allowNull: true,
    },
    uuid: {
      type: Sequelize.STRING,
      allowNull: false,
    },
    username: {
      type: Sequelize.STRING,
      allowNull: false,
      unique: true,
    },
    role:{
      type:Sequelize.ENUM,
      values:['admin','guest','user'],
      allowNull:false
    },
    status:{
      type:Sequelize.INTEGER,
      defaultValue:1,
      allowNull:false
    },
    DOB:{
      type:Sequelize.DATE,
      allowNull:true
    },
    gender:{
      type:Sequelize.ENUM,
      values:['male','female'],
      allowNull:false
    }
  
  },
  {
    tableName: "users",
  }
);

module.exports = users;
