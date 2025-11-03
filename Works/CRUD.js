const express=require('express');
const app=express();
const port=3000;

const employee=[
    {id:1,ename:'John',salary:50000,dept:'IT'},
    {id:2,ename:'Jane',salary:60000,dept:'HR'},
    {id:3,ename:'Doe',salary:55000,dept:'Finance'},
    {id:4,ename:'Smith',salary:70000,dept:'IT'},
    {id:5,ename:'Emily',salary:65000,dept:'HR'},
    {id:6,ename:'Michael',salary:72000,dept:'Finance'}
];


app.get(`/`,(req,res)=>{
    res.send({"status":200,"msg":'Hello World'});
})

app.get('/api/employees',(req,res)=>{
    res.send(employee);
});


app.get('/api/employees/:id',(req,res)=>{
    const id=parseInt(req.params.id)
    if(isNaN(id))
        return res.status(400).send({"status":400,"msg":"Invalid ID"});
    const emp=employee.find(e=>e.id===id);
    if(emp)
        return res.send(emp);
    return res.status(404).send({"status":404,"msg":"Employee not found"});
});

app.use(express.json());

//post request and response

app.post('/api/employees',(req,res)=>{
    const {body}=req;
    const newemp={id:employee[employee.length-1].id+1,...body};
    employee.push(newemp);
    return res.status(201).send(newemp);
})

//put request and response
app.put('/api/employees/:id',(req,res)=>{
    console.log(req.body);
    const id=parseInt(req.params.id)
    if(isNaN(id))
        return res.status(400).send({"status":400,"msg":"Invalid ID"});
    const emp=employee.findIndex((e)=>e.id===id);
    
    if(emp===-1)
        return res.status(404).send({"status":200,"msg":"Employee not found"});
    const {body}=req;
    employee[emp]={id:id,...body};
    return res.status(200).send({"status":200,"msg":"updated successfully","employee":employee[emp]});
})

app.patch('/api/employees/:id',(req,res)=>{
    const id=parseInt(req.params.id)
    if(isNaN(id))
        return res.status(400).send({"status":400,"msg":"Invalid ID"});
    const emp=employee.findIndex((e)=>e.id===id);
    
    if(emp===-1)
        return res.status(404).send({"status":404,"msg":"Employee not found"});
    const {body}=req;
    employee[emp]={...employee[emp],...body};
    return res.status(201).send({"status":201,"msg":"updated successfully"});
});

app.delete('/api/employees/:id',(req,res)=>{
    const id=parseInt(req.params.id)
    if(isNaN(id))
        return res.status(400).send({"status":400,"msg":"Invalid ID"});
    const emp=employee.findIndex((e)=>e.id===id);
    
    if(emp===-1)
        return res.status(404).send({"status":404,"msg":"Employee not found"});
    employee.splice(emp,1);
    return res.status(200).send({"status":200,"msg":"deleted successfully"});
});


app.listen(port,()=>{
    console.log(`server is running at port ${port}`);
})