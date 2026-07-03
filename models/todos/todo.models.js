import mongoose from "mongoose"

const todoSchema=new mongoose.Schema({
    content:{
        type:String,
        required:true
    },
    complete:{
        type:Boolean,
        default:false
    },
    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
    subTodos:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"SubTodo"
        }
    ]// Array of Subtodos    
},{timestamps:true})

export const Todo=mongoose.model("Todo",todoSchema)

//todos-> when this variable stores in db its name will be stores as lowercase plural