const express = require('express');
const mysql=require('mysql2');

const con=mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"Murali@2503",
    database:"testdb"
});


con.connect((err)=>{
    if(err) console.log(err);
    else console.log("Connected to database");
});


const postMethod=(req,res)=>{
    const details=req.body;
    console.log(details);
    if(!details){
        res.send({"status":400,"error":details});
        return;
    }
    con.query("insert into student(name,mark,dept) values(?,?,?)",[details.name,details.mark,details.dept],(err,result)=>{
        if(err)
            res.send({"status":500,"error":err});
        else
            res.send({status:200,message:result});
    });
};

const getMethod=(req,res)=>{
    con.query("select * from student",(err,result)=>{
        if(err)
            res.send({"status":500,"error":err});
        else
            res.send({"status":200,"data":result});
    })
};

const deleteMethod=(req,res)=>{
    const name=req.params.name; 
    con.query("delete from student where name=?",[name],(err,result)=>{
        if(err)
            res.send({"status":500,"error":err});
        else
            res.send({"status":200,"data":result});
    });
};

const putMethod=(req,res)=>{
    const name=req.params.name;
    const details=req.body;
    if(details)
    {
        con.query("update student set ? where name=?",[details,name],(err,result)=>{
            if(err)
                res.send({"status":500,"error":err});
            else
                res.send({"status":200,"data":result});
        });
    }
    else res.send({"status":400,"error":"Bad request"})
};

module.exports={postMethod,getMethod,deleteMethod,putMethod};