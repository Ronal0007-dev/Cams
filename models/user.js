'use strict';

module.exports = function(sequelize, DataTypes){
  const user = sequelize.define('user', {
    fName: DataTypes.STRING,
    allowNull: false
    }, 
    {
      lName: DataTypes.STRING,
      allowNull: false
    },
    {
      email: DataTypes.STRING,
      allowNull: false
    },
    {
      password: DataTypes.STRING,
      allowNull: false
    },
    {})
    return user;
};