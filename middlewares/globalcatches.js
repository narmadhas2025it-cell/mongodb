let globalerrors=(err,req,res,next)=>{
    console.log(err.stack)
    res.status(500).send("Something went wrong")
    next()
}

module.exports=globalerrors