import mongoose from 'mongoose'

const medicalrecordSchema=new mongoose.Schema({},{timeStamps:true})

export const MedicalRecord=mongoose.model("MedicalRecord",medicalrecordSchema)