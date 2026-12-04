const Users=require('../models/usermodel')
const bcrypt=require('bcrypt')
const jwt=require('jsonwebtoken')
const sendemail=require('../utils/gmail')
let signup=async(req,res)=>{
    const{username,password,email,role}=req.body
    //verify wwhether the user is providing all the details or null
    if(!username || !password || !email ||!role){
        return res.json({msg:"missing fields"})
    }
    //check whether the user is already exist
    let userfound=await Users.findOne({username})
    if (userfound){
        return res.json({msg:"user alrady exist"})
    }

    //hash the paswords before storing them in the db
    let hashedpassword=await bcrypt.hash(password,10)



    await Users.create({username,password:hashedpassword,email,role})
    
    await sendemail(email,username)
    res.status(201).json({msg:"registration successfull"})
}



let signin=async(req,res)=>{
    const{email,password}=req.body
    if(!email||!password){
        return res.json({msg:"missing fields"})
    }
    //check the email is correct or not
    let userfound=await Users.findOne({email})
    if (!userfound){
        return res.json({msg:"User not found or email is wrong"})
    }
    //check the password is correct or not
    let ispassword=await bcrypt.compare(password,userfound.password)
    if(!ispassword){
        return res.json({msg:"Invalid password"})
    }

    let token=await jwt.sign({useremail:email,role:userfound.role,and:'sece backend'},process.env.JWTSECRET,{expiresIn:'10d'})
    res.json({msg:"Login successful",token})
}


module.exports={signup,signin}