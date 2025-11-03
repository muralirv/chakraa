const express=require('express')
const app=express()

const port =3000;

const product=[
    {id:1,ename:'Laptop',price:80000},
    {id:2,ename:'Mobile',price:20000},
    {id:3,ename:'Tablet',price:30000},
    {id:4,ename:'Monitor',price:15000}
];

app.get('/',(req,res)=>{
    res.send({msg:'Hello World'});
});

app.get('/api/products',(req,res)=>{
    const {filter,value}=req.query;
    if(filter && value)
    {
        const fp=product.filter((p)=>p[filter].toLowerCase().includes(value))
        return res.send(fp);
    }
    return res.send(product);
});

app.get('/api/products/:id',(req,res)=>{
    const id=parseInt(req.params.id);
    const prod=product.find((p)=>p.id===id);
    if(!prod)
        return res.status(404).send({msg:'Product not found'});
    return res.send(prod);
});

// Middleware to parse JSON body
app.use(express.json());

// POST endpoint to add a new product
app.post('/api/products',(req,res)=>{
    console.log(req.body)
    const {body}=req;
    const newProduct={id:product[product.length-1].id+1,...body};
    product.push(newProduct);
    return res.status(201).send(newProduct);
})


//put request and response
app.put('/api/products/:id',(req,res)=>{
    console.log(req.body)
    const id=parseInt(req.params.id);
    const {body}=req;
    const index=product.findIndex((val)=>val.id===id)
    console.log(index,id,req.params.id);
    if(index===-1)
        return res.status(404).send("no that specify record");
    product[index]={id:id,...body};
    return res.status(200).send("updated sucessfully")
});


app.listen(port,()=>{
    console.log(`Server is running on http://localhost:${port}`);
})