const {Sequelize}=require('sequelize');

const sequelize=new Sequelize('convo','root',"Murali@2503",{
    host:'localhost',
    dialect:'mysql',
});
(async()=>{
    try{
        await sequelize.authenticate();
        console.log("connected");
    }
    catch(err)
    {
        console.log(err);
    }
})();

module.exports={sequelize};