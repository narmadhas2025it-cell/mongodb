const {signup,signin}=require('../controllers/usercontroller')
const uservalidate=require('../middlewares/uservalidate')
const express=require('express')
let router=express.Router()
router.post('/register',uservalidate,signup)
router.post('/login',signin)

module.exports=router
