//client will send the token verify the token
const jwt=require('jsonwebtoken')
let auth=async(req,res,next)=>{
    
    try{
        let token=req.headers.authorization.split(" ")[1]
        if(!token)  return res.status(401).json({msg:"Token is required"})
        req.user=await jwt.verify(token,process.env.JWTSECRET)
        next();
    }
    catch(error){
        res.status(401).json({msg:"Oops!,a Authentication failed!!"})
    }
}
module.exports=auth