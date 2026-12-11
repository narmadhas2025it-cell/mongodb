const {z} =require('zod')

let productzodschema=z.object({
    title:z.string(),
    price:z.number().min(1),
    image:z.string()
})



let validate=(req,res,next)=>{
    let productvalidation=productzodschema.safeParse(req.body)
    if (!productvalidation.success){
        return res.json({msg:"product validation error"})
    }  
    next()
}

module.exports=validate

