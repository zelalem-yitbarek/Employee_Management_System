import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    fullname:{type:String,required:true},
    phone:{type:String,required:true},
    password:{type:String,required:true},
    role:{type:String,enum:["admin","employee"],required:true},
    profilepic:{type:String},
    createdDate:{type:Date,default:Date.now},
    updatedDate:{type:Date,default:Date.now},
})

const User = mongoose.model("user",userSchema)
export default User