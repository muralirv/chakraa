const {Sequelize,DataTypes,Model}=require('sequelize');

const {sequelize}=require('../db/db.js');

class Subjects extends Model{}

Subjects.init(
    {
        id:{
            type:DataTypes.INTEGER,
            autoIncrement:true,
            primaryKey:true
        },
        name: DataTypes.STRING,
    },{
        sequelize,
        modelName:'User',
        tableName:'subjects',
        timestamps:false
    }
);
sequelize.sync({alter:false});

module.exports={Subjects};
// id int(5) auto_increment primary key,name varchar(25)