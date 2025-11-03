const {con}=require('../db/db.js');
const jwt=require('jsonwebtoken');


const login=(req,res)=>{
    //console.log(req.body);
    const {name,password}=req.body;

    if(!name || !password){
        return  res.status(400).json({message:'Name and password are required'});
    }
    const query='SELECT * FROM users WHERE name=? AND password=?';
    con.query(query,[name,password],(err,results)=>{
        if(err){
            return res.status(500).json({message:'Database error',error:err});
        }
        else{
            if(results.length>0){
                //const id=`select id from users where name='${name}' and password='${password}'`;
                console.log(results);
                const token=jwt.sign(name,'chakra universe secret key');
                return res.status(200).json({message:'Login successful',token:token});
            }else{
                return res.status(401).json({message:'Invalid credentials'});
            }
        }
    });
}


const dashboard=(req,res)=>{
    console.log(req.headers.token);
    if(!req.headers.token){
        return res.status(401).json({message:'Token is required'});
    }
    jwt.verify(req.headers.token,'chakra universe secret key',(err,decoded)=>{
        if(err){
            return res.status(401).json({message:'Invalid token',error:err});
        }else{
            return res.status(200).json({message:'Welcome to the dashboard',user:decoded});
        }   
    });
}




module.exports={login,dashboard};