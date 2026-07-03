import mongoose from 'mongoose'

const doctorsSchema=new mongoose.Schema({
    name:{
        type:String,
        reuired:true
    },
    salary:{
        type:Number,
        required:true
    },
    address:{
        type:String,
        required:true
    },
    qualifications:{
        type:String,
        required:true
    },
    gender:{
       type:String,
       required:true,
       enum:["M","F","O"] 
    },
    experienceInYears:{
        type:Number,
        default:0
    },
    worksInHospitals:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"Hospital"
        }
    ]
},{timeStamps:true})

export const Doctors=mongoose.model("Doctors",doctorsSchema)