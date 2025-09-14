const mongoose = require("mongoose")

const roadmapSchema = new mongoose.Schema({
    email:{
        type:String
    },
    skill:{
        type:String,
        required:true,
        trin:true
    },
    experience:{
        type:String,
        required:true,
        trim:true,
    },
    time:{
        type:Number,
        required:true,
        
    },
    goal:{
        type:String,
        required:true,
        trim:true
    },
    roadmap: String,
    checklist: [{ task: String, completed: Boolean }],
    badges: [{ type: String }], 
    createAt:{
        type:Date,
        default:Date.now()
    }
})

module.exports = mongoose.model("UserRoadmap",roadmapSchema)