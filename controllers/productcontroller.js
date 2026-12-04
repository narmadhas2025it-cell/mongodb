const product=require('../models/productmodel')

let createproducts=async(req,res)=>{
    try{
        await product.create(req.body)
        res.status(200).json({msg:"products saved"})
    } catch(error){
        res.json({msg:error.message})
    }
}


let bulkproducts=async(req,res)=>{
    try{
        await product.insertMany(req.body)
        res.status(201).json({msg:"products saved"})
    } catch(error){
        res.json({msg:error.message})
    }
}

let fetchallproducts=async(req,res)=>{
    try{
        let productslimit=req.query.maxlimit
        let fetchedproducts=await product.find().limit(productslimit);
        
        res.status(200).json(fetchedproducts) 
    } catch(error){
        res.json({msg:error.message})
    }
}

let fetchproduct=async(req,res)=>{
    try{
        let productid=req.query.pid
        let fetchedproduct=await product.findById(productid)
         res.status(200).json(fetchedproduct) 
    } catch(error){
        res.json({msg:error.message})
    }
}

let updateproduct=async(req,res)=>{
    try{
       let proid=req.params.id
       await product.findByIdAndUpdate(proid,req.body)
       res.json({msg:"product is updated"})
    } catch(error){
        res.json({msg:error.message})
    }
}

let deleteproduct=async(req,res)=>{
    try{
        let proid=req.params.id
        await product.findByIdAndDelete(proid)
        res.json({msg:"product deleted"})
    } catch(error){
        res.json({msg:error.message})
    }
}


module.exports={createproducts,bulkproducts,fetchallproducts,fetchproduct,updateproduct,deleteproduct}
