const Sequelize = require("sequelize");


const sequelize = new Sequelize("first", "root", "root", {
    dialect: "mysql",
    host: "localhost"
})

module.exports = sequelize;