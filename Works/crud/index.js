const express=require('express');
const mysql=require('mysql2');
const app=express();
const router=require('./routes/router.js');

app.use(router);

app.listen(3000,()=>{
    console.log("Server is running on port 3000");
});