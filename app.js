// let products = require('./products')
// let cors=require('cors')
// const mongoose=require('mongoose')
// const express = require('express');
// const app = express()
// const port = 3000


// let logger=function(req,res,next){
//   console.log(req.method,Date.now(),"midleware passed")
//   next();
// }

// //inbuilt middleware with converts json format
// app.use(logger)
// app.use(express.json())

// app.use(cors({
//     origin:'http://localhost:5173'
// }))




// //s2 establish a connection between the server and the db
// async function connection(){
//       await mongoose.connect('mongodb://localhost:27017/secedbwinin')
// }
// let productschema=new mongoose.Schema({
//   title:{type:String,required:true},
//   price:{type:Number,required:true},
//   image:{type:String,required:true},
// })

// //create a model
// let productmodel=mongoose.model('products',productschema)






// //app,METHOD(PATH,HANDLER);
// app.get('/', (req, res) => {
//   res.send('Hello World!')
// })

// app.get('/products', (req, res) => {
//   res.json(products)
// })

// //create a route where seller can post the products
// app.post('/products',(req,res)=>{
//         const {id,title,price,image} = req.body
//         let newproduct ={id,title,price,image}
//         products.push(newproduct)
//         res.json({msg:"product saved successfully"})
// })

// app.get('/products/:productid',(req,res)=>{
//      let id=req.params.productid
//      res.json(products[id-1])
// })

// //query parameters


// app.listen(port, async () => {
//   console.log(`Example app listening on port ${port}`)


//   connection();
//   console.log('mongodb is connected')
//   // await productmodel.create({
//   //   title:"iphone 17",
//   //   price:90000,
//   //   image:"http:iphone.jpeg"
//   // })


// //   await productmodel.insertMany([{
// //     title:"iphone 18",
// //     price:140000,
// //     image:"http:iphone.jpeg"
// //   },
// // {
// //   title:"iphone 17 pro",
// //     price:120000,
// //     image:"http:iphone.jpeg"
// // },{
// //   title:"iphone 16 pro max",
// //     price:80000,
// //     image:"http:iphone.jpeg"
// // }])

// // let p=await productmodel.find()
// // console.log(p)


// // let p=await productmodel.findOne({title:"iphone 16 pro max"})
// // console.log(p)

// // let p=await productmodel.findById('6b0d00e6f9b08d1858e95041')
// // console.log(p)
// // let p=await productmodel.deleteOne({title:"iphone 17"})
// // console.log(p)

// let p=await productmodel.findByIdAndUpdate('6b0d01e891ef385343112c7a',{price:"92000"})
// console.log(p)

// })