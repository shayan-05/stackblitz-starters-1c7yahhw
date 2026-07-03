import mongoose from 'mongoose'

const hospitalSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    addressLine1:{
        type:String,
        required:true
    },
    city:{
        type:String,
        required:true
    },
    pincode:{
        type:String,
        required:true
    },                         
    specializedIn:{
        type:String,
        required:true
    }
    
},{timeStamps:true})

export const Hospital=mongoose.model("Hospital",hospitalSchema)