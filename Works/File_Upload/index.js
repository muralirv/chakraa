const express=require('express');
const router=require('./routes/router.js');
const app=express();
const {sequelize}=require('./db/db.js')
const port=3000;

app.use(express.json());
app.use(router);

app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
});