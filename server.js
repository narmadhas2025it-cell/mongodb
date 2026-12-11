const express = require('express');
const morgan = require('morgan')
let cors=require('cors')
const helmet=require('helmet')
const connection = require('./config/db')
const product = require('./models/productmodel')
const limiter=require('./middlewares/ratelimit.js')
const globalerrors=require('./middlewares/globalcatches.js')
const productrouter=require('./routes/productroutes.js')
const userrouter=require('./routes/userroutes.js')
const compression = require('compression');
// const Users=require('./models/usermodel.js')
// const bcrypt=require('bcrypt')
// const sendemail=require('./utils/gmail')
// const jwt=require('jsonwebtoken')
require('dotenv').config()
const app = express();
const port = process.env.PORT||5000

//To register a MIDDLEWARE
app.use(express.json())
app.use(morgan('combined'))

app.use(cors({
    origin:'http://localhost:5173'
}))

app.use(limiter)
app.use(helmet())


app.use('/',productrouter)
app.use('/api',userrouter)

app.use(compression())
app.use(globalerrors)

app.get('/health',(req,res)=>{
    res.json({msg:"server is active "})
})

// app.post('/products',async(req,res)=>{
//     try{
//         await product.create(req.body)
//         res.status(200).json({msg:"products saved"})
//     } catch(error){
//         res.json({msg:error.message})
//     }
// })

// app.post('/bulkproducts',async(req,res)=>{
//     try{
//         await product.create(req.body)
//         res.status(201).json({msg:"products saved"})
//     } catch(error){
//         res.json({msg:error.message})
//     }
// })


// app.get('/products',async(req,res)=>{
//     try{
//         let productslimit=req.query.maxlimit
//         let fetchedproducts=await product.find().limit(productslimit);
        
//         res.status(200).json(fetchedproducts) 
//     } catch(error){
//         res.json({msg:error.message})
//     }
// })

// app.get('/product',async(req,res)=>{
//     try{
//         let productid=req.query.pid
//         let fetchedproduct=await product.findById(productid)
//          res.status(200).json(fetchedproduct) 
//     } catch(error){
//         res.json({msg:error.message})
//     }
// })


// app.delete('/product/:id',async(req,res)=>{
//     try{
//         let proid=req.params.id
//         await product.findByIdAndDelete(proid)
//         res.json({msg:"product deleted"})
//     } catch(error){
//         res.json({msg:error.message})
//     }
// })

// app.patch('/product/:id',async(req,res)=>{
//     try{
//        let proid=req.params.id
//        await product.findByIdAndUpdate(proid,req.body)
//        res.json({msg:"product is updated"})
//     } catch(error){
//         res.json({msg:error.message})
//     }
// })

// //--------------------------user route---------------------------------
// app.post('/register',async(req,res)=>{
//     const{username,password,email,role}=req.body
//     //verify wwhether the user is providing all the details or null
//     if(!username || !password || !email ||!role){
//         return res.json({msg:"missing fields"})
//     }
//     //check whether the user is already exist
//     let userfound=await Users.findOne({username})
//     if (userfound){
//         return res.json({msg:"user alrady exist"})
//     }

//     //hash the paswords before storing them in the db
//     let hashedpassword=await bcrypt.hash(password,10)



//     await Users.create({username,password:hashedpassword,email,role})
    
//     await sendemail(email,username)
//     res.status(201).json({msg:"registration successfull"})
// })



// app.post('/login',async(req,res)=>{
//     const{email,password}=req.body
//     if(!email||!password){
//         return res.json({msg:"missing fields"})
//     }
//     //check the email is correct or not
//     let userfound=await Users.findOne({email})
//     if (!userfound){
//         return res.json({msg:"User not found or email is wrong"})
//     }
//     //check the password is correct or not
//     let ispassword=await bcrypt.compare(password,userfound.password)
//     if(!ispassword){
//         return res.json({msg:"Invalid password"})
//     }

//     let token=await jwt.sign({useremail:email,and:'sece backend'},process.env.JWTSECRET,{expiresIn:'10d'})
//     res.json({msg:"Login successful",token})
// })






app.listen(port,()=> {
    console.log(`server is running on ${port}`)
connection();
})