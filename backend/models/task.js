import mongoose from "mongoose";

const taskschema=new mongoose.Schema({
    Email:String,
    title: { type: String, required: true },
    description: String,
})

export default mongoose.model('task',taskschema);