const express = require("express")
const app = express()
const cors=require ("cors")
app.use(cors())
require("dotenv").config()
app.use(express.json())

const connectDB = require("./config/connectDB")
connectDB()
app.use("/api",require("./routes/personRoutes"))


const PORT = process.env.PORT
app.listen(PORT,()=> console.log("my server is running on port:",PORT))