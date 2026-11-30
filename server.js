const express = require('express');
const morgan = require('morgan')
let cors=require('cors')
const connection = require('./config/db')
const product = require('./models/productmodel')
const limiter=require('./middlewares/ratelimit.js')
const app = express();
const port = 3000;

//To register a MIDDLEWARE
app.use(express.json())
app.use(morgan('combined'))

app.use(cors({
    origin:'http://localhost:5173'
}))

app.use(limiter)

app.get('/health',(req,res)=>{
    res.json({msg:"server is active "})
})

app.post('/products',async(req,res)=>{
    try{
        await product.create(req.body)
        res.status(200).json({msg:"products saved"})
    } catch(error){
        res.json({msg:error.message})
    }
})

app.post('/bulkproducts',async(req,res)=>{
    try{
        await product.create(req.body)
        res.status(201).json({msg:"products saved"})
    } catch(error){
        res.json({msg:error.message})
    }
})


app.get('/products',async(req,res)=>{
    try{
        let productslimit=req.query.maxlimit
        let fetchedproducts=await product.find().limit(productslimit);
        
        res.status(200).json(fetchedproducts) 
    } catch(error){
        res.json({msg:error.message})
    }
})

app.get('/product',async(req,res)=>{
    try{
        let productid=req.query.pid
        let fetchedproduct=await product.findById(productid)
         res.status(200).json(fetchedproduct) 
    } catch(error){
        res.json({msg:error.message})
    }
})


app.delete('/product/:id',async(req,res)=>{
    try{
        let proid=req.params.id
        await product.findByIdAndDelete(proid)
        res.json({msg:"product deleted"})
    } catch(error){
        res.json({msg:error.message})
    }
})

app.patch('/product/:id',async(req,res)=>{
    try{
       let proid=req.params.id
       await product.findByIdAndUpdate(proid,req.body)
       res.json({msg:"product is updated"})
    } catch(error){
        res.json({msg:error.message})
    }
})

app.listen(port,()=> {
    console.log(`server is running on ${port}`)
connection();
})