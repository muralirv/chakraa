const express=require('express');
const app=express();

app.listen(3000,()=>{
    console.log("Server is running on port 3000");
});

app.get('/',(req,res)=>{
    res.status(200).send(`Hello, World!`);
})

app.get('/home',(req,res)=>{
    res.status(301).redirect(`/`);
})

app.get('/about',(req,res)=>{
    res.status(200).send(`about page`);
})

app.get('/contact',(req,res)=>{
    res.status(200).send(`contact page`);
})

app.use((req,res)=>{
    res.status(404).send(`404 Error! Page Not Found`);
});