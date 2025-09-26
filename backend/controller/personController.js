const Person=require("../models/personSchema") 
const bcrypt=require("bcrypt") 
const jwt=require("jsonwebtoken")
const Product = require("../models/productSchema")
const Order = require("../models/orderSchema")

const register=async(req,res)=>{
    try{
          const {name,email,password} = req.body
        const newUser = await Person.findOne({email})
        if(newUser) return res.status(400).json({msg:"user already exist, try to login "})
            else {
            const hashpwd = await bcrypt.hash(password,10)
            const createUser = await Person.create({name,email,password:hashpwd})
            const token = jwt.sign({id:createUser._id}, process.env.JWT_SECRET_KEY, {expiresIn:'7d'})
            res.status(200).json({msg:"user created", token:token, person : createUser})
            }

    }
    catch(error){
        res.status(500).json({msg:"something wont wrong /register ", error:error.message});
        
    }
}



const login=async(req,res)=>{
         try{
        const {email,password} = req.body
        const userExist = await Person.findOne({email})
        if(!userExist) return res.status(400).json({msg:"user does not exist, try to register "})
            else {
            const checkPwd = await bcrypt.compare(password,userExist.password)
            if (!checkPwd) res.status(404).json({msg:"password does not match pls try again!"})
            const token = jwt.sign({id:userExist._id}, process.env.JWT_SECRET_KEY, {expiresIn:'7d'})
            res.status(200).json({msg:"login success", token:token, person : userExist})
            }
    }
    catch(error){
        res.status(500).json({msg:"something wont wrong /login ", error:error.message});
    }
}


const createProduct =async(req,res)=>{
 try{
        const {title,description,price,poster}=req.body
        const newProduct=await Product.create (req.body)
        res.status(200).json({msg:"product added success",product:newProduct})
        }
        
    catch(err){
        res.status(500).json({msg:"something wont wrong/ createProduct",error:err.message});
         
    }
}

const getProduct =async(req,res)=>{
 try{
      
        const products =await Product.find()
        res.status(200).json({msg:"get all product",product:products})
        }
        
    catch(err){
        res.status(500).json({msg:"something wont wrong/ getPorduct",error:err.message});
         
    }
}

const createOrder =async(req,res)=>{
 try{
      const{personId, productList} = req.body        
      const newOrder =await Order.create({Products:productList,owner:personId})
        res.status(200).json({msg:"send Order",order:newOrder})
        }
        
    catch(err){
        res.status(500).json({msg:"something wont wrong/ create order",error:err.message});
         
    }
}


const getUserOrder =async(req,res)=>{
 try{
      const{personId} = req.body      
      const userOrder =await Order.find({owner:personId})
        res.status(200).json({msg:"get user Order",order:userOrder})
        }
        
    catch(err){
        res.status(500).json({msg:"something wont wrong/ get user order ",error:err.message});
         
    }
}


module.exports={register,login,createProduct,getProduct,createOrder,getUserOrder}