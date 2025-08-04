'use strict';

module.exports = function(sequelize, DataTypes){
  const news = sequelize.define('news', {
    name: DataTypes.STRING,
    allowNull: false
  },
    {
      title: DataTypes.STRING,
      allowNull: false
    },{})
    return news;
}