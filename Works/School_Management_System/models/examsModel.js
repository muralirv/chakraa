const {Sequelize,DataTypes,Model}=require('sequelize');

const {sequelize}=require('../db/db.js');

class Exams extends Model{}

Exams.init(
    {
        id:{
            type:DataTypes.INTEGER,
            autoIncrement:true,
            primaryKey:true
        },
        name: DataTypes.STRING,
    },{
        sequelize,
        modelName:'Exams',
        tableName:'exams',
        timestamps:false
    }
);
sequelize.sync({alter:false});

module.exports={Exams};
// id int(5) auto_increment primary key,name varchar(25)