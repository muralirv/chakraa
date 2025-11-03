const { Model,Sequelize ,DataTypes} = require("sequelize");
const {sequelize}=require("../db/db.js");

class User extends Model{}

User.init(
    {
        id:{
            type:DataTypes.INTEGER,
            primaryKey:true,
            autoIncrement:true,
        },
        fileName:{type:DataTypes.STRING,allowNull:false},
        filePath:{type:DataTypes.STRING(255),allowNull:false},
    },
    {
        sequelize,
        modelName:'User',
        tableName:'file',
        timestamps:false,
    }
);

sequelize.sync({alter:false});

module.exports={User};