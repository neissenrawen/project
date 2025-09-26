const mongoose= require("mongoose")

const personSchema = mongoose.Schema({
    name: {type:String, required: true},
    email: {type:String, required: true},
    password: {type:String, required: true}
})
const Person = mongoose.model("person", personSchema)
module.exports= Person