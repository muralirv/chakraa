
const isAdmin=(req,res,next)=>{
    console.log("isAdmin middleware called", req.decoded);
    if(req.decoded && req.decoded.role && req.decoded.role==='admin'){
        next();
    } else {
        return res.status(403).json({message:"Forbidden: Admins only"});
    }
};

module.exports={isAdmin};