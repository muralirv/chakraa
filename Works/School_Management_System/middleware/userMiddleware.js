const jwt=require('jsonwebtoken');

const userMiddleware=(req,res,next)=>{
    const token=req.headers.token;
    
    if(!token){
        console.log(token);
        return res.status(401).json({message:"Unauthorized: No token provided"});
    }
    jwt.verify(token,'charkra_universal_techlabs_secret_key',(err,decoded)=>{
        if(err){
            return res.status(401).json({message:"Unauthorized: Invalid token"});
        }
        req.decoded=decoded;
        console.log(decoded);
        next();
    }); 
};


module.exports={userMiddleware};