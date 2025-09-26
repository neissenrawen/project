const router = require("express").Router()
const {register,login,createProduct,getProduct,createOrder,getUserOrder} = require("../controller/personController")
const authMiddleware = require("../middleware/authmiddleware")

router.post("/register", register)
router.post("/login", login)
router.post("/createproduct", createProduct) //admin 
router.get("/getproduts",  getProduct)
router.post("/createorder",authMiddleware, createOrder)
router.get("/getuserorder",authMiddleware, getUserOrder)

module.exports= router 