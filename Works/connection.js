const express=require('express');
const mysql=require('mysql2');

const con=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'Murali@2503'
});

con.connect((err)=>{
    if(err) 
        console.log("Error in connection");
     else
    {
        console.log("Connected");
        let query="CREATE DATABASE if not exists mysqlnodeDB";
        con.query(query,(err,result)=>{
            if(err)
            {
                console.log("Error in creating database");
            }
            else
                console.log("Database created");
        });
        let useDB="use mysqlnodeDB";
        con.query(useDB,(err)=>{
            if(err)
                console.log("Error in using database");
            else
            {
                // creation of table
                console.log("Using database");
                let create="create table  if not exists customer(id int(3) primary key,name varchar(15),address varchar(20))";
                con.query(create,(err,result)=>{
                    if(err)
                        console.log(err);
                    else
                        console.log("Table created");
                });

                // insertion of data

                let insert=`insert into customer values(2,'pooja','chennai')`;
                con.query(insert,(err,result)=>{
                    if(err)
                        console.log(err);
                    else
                        console.log("Data inserted");
                });

                // selection of data

                let select="select * from customer";
                con.query(select,(err,result)=>{
                    if(err)
                        console.log(err);
                    else
                        console.log(result);    
                });


                // updation of data

                let update="update customer set address='bangalore' where id=1";
                con.query(update,(err,result)=>{
                    if(err)
                        console.log(err);
                    else
                        console.log("Data updated");
                });

                // deletion of data

                let del="delete from customer where id=1";
                con.query(del,(err,result)=>{
                    if(err)
                        console.log(err);
                    else
                        console.log("Data deleted");    
                });
                
            }
        }); 
    }
});