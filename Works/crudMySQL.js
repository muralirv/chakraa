const mysql=require('mysql2');

const con=mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"Murali@2503",
    database:"nodemysql"
});

con.connect(err=>{
    if(err) throw err;
    console.log("\nConnected to MySQL Database!");
})

const use="use nodemysql";

con.query(use,(err)=>{
    if(err) throw err;
    console.log("\nUsing mysqlnodedb database\n");
});

function createTable(){
    const sql="create table products(id int auto_increment primary key,name varchar(255),price int(5))";
    con.query(sql,(err,result)=>{
        if(err) throw err;
        console.log("\nTable created\n");
    });
}
//createTable();

function insertProduct(){
    const sql=`insert into products(name,price) values("penicl",10),("mobile",10000);`;
    con.query(sql,(err,result)=>{
        if(err) throw err;
        console.log("\ndata is inserted\n");
    });
}

//insertProduct();


function readtable(){
    const sql="select * from products";
    con.query(sql,(err,result)=>{
        if(err) throw err;
        console.log("\nData from table products\n");
        console.log(result);
    });
}


readtable()

function updatetable()
{
    const query=`update products set price=20000 where id=4`;
    con.query(query,(err,result)=>{
        if(err) throw err;
        console.log("\ndata is updated\n");
    });
}

//updatetable()


function deleteTable()
{
    const query=`delete from products where id=2`;
    con.query(query,(err,result)=>{
        if(err) throw err;
        console.log("\ndata is deleted\n");
    });
}
//deleteTable();







