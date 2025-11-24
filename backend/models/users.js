import mongoose from "mongoose";

const userschema=new mongoose.Schema({
    FullName: String,
    Email: String,
    Password:String
})

export default mongoose.model('users',userschema);