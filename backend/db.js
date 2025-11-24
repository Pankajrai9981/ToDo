import mongoose from "mongoose";


const connectdb=async()=>{
    try {
        await mongoose.connect('mongodb+srv://pankaj11:pankaj11@cluster0.xqlqjfd.mongodb.net/?appName=Cluster0')
        console.log('mongoose connected sussfully');
        
    } catch (error) {
        console.log('mongoose error',error);
        
        
    }

}

export default connectdb;