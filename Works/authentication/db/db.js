const mysql=require('mysql2');

const con=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'Murali@2503',
    database:'testdb'
});
con.connect((err)=>{
    if(err){
        console.log('Error connecting to database',err);
    }else{
        console.log('Connected to database');
    }
});

module.exports={con};