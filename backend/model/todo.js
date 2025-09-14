const mongoose = require("mongoose") 

const todoSchema = new mongoose.Schema({
    email:{
        type:String,
        required:true,
        trim:true,
    },
    todos:
   [     
    {
        type:String,
        required:true,
        trim:true,
   },
    ],
    
})

module.exports = mongoose.model("todo",todoSchema)