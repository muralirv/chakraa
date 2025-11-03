const express=require('express');
const app=express();
const port=3000;

const userData=[
    {id:1,name:'Alice',email:'alice@gmail.com'},
    {id:2,name:'Bob',email:'bob@gmail.com'},
    {id:3,name:'Charlie',email:'charliee@gmail.com'},
    {id:4,name:'David',email:'david@gmail.com'}
];


app.get('/',(req,res)=>{
    res.send({msg:'Hello World'});
});

app.get('/api/userData',(req,res)=>{
    res.send(userData);
});

app.get('/api/userData/:id',(req,res)=>{
    const user=userData.find(u=>u.id===parseInt(req.params.id));
    if(!user) return res.status(404).send({msg:'User not found'});
    return res.send(user);
});


app.listen(port,()=>{
    console.log(`Server is running on http://localhost:${port}`);
});