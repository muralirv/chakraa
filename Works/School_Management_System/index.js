const express=require('express');
const app=express();
const port=3000;
const {con}=require('./db/db.js');
const userRouter=require('./routes/userRouter.js');

app.use(express.json());
app.use(userRouter);

app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
});