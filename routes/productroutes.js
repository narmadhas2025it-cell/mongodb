const express=require('express')
const validate=require('../middlewares/validation')
const auth=require('../middlewares/authentication')
const accessroles=require('../middlewares/authorization')
const router=express.Router()
const {createproducts,bulkproducts,fetchallproducts,fetchproduct,updateproduct,deleteproduct}=require('../controllers/productcontroller')

router.post('/products',auth,accessroles("seller","admin"),validate,createproducts)
router.post('/bulkproducts',auth,accessroles("seller","admin"), bulkproducts)
router.get('/products',auth ,fetchallproducts)
router.get('/product',auth, fetchproduct)
router.patch('/product/:id',auth ,accessroles("seller","admin"),updateproduct)
router.delete('/product/:id',auth ,accessroles("seller","admin"),deleteproduct)

module.exports=router
