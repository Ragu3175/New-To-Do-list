const mongoose = require("mongoose");
const { type } = require("os");
const { ref } = require("process");

const taskSchema =  mongoose.Schema({
    title : {
        type:String,
        required : true,
        trim : true
    },
    completed : {
        type:Boolean,
        default : false,
    },
    completeddate:{
        type:Date,
        default:Date.now
    },
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Signup",
        required:true
    }

});

module.exports = mongoose.model("Task",taskSchema)