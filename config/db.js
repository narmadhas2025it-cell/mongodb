const mongoose=require('mongoose')
let dns=require('dns')
dns.setServers(['8.8.8.8','8.8.4.4'])
require('dotenv').config()
let connection=async()=>{
    try{

      await mongoose.connect(process.env.MONGODBURL, {
    serverSelectionTimeoutMS: 10000
})
      console.log("db connected")
    }catch(error){
      console.log(error.message)
      process.exit(1)
    }
}
module.exports=connection