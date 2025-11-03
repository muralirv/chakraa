const {Sequelize,DataTypes,Model}=require('sequelize');

const {sequelize}=require('../db/db.js');

class User extends Model{}

User.init(
    {
        id:{
            type:DataTypes.INTEGER,
            autoIncrement:true,
            primaryKey:true
        },
        name: DataTypes.STRING,
        password: DataTypes.STRING,
        email:{
            type:DataTypes.STRING,
            unique:true
        },
        role: DataTypes.STRING,
        photoes: DataTypes.STRING(255),
    },{
        sequelize,
        modelName:'User',
        tableName:'users',
        timestamps:false
    }
);
sequelize.sync({alter:false});

module.exports={User};

// id int(5) auto_increment primary key,name varchar(25),
// password varchar(25),email varchar(25) unique,
// role varchar(25)