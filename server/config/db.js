import mongoose from "mongoose";
const connectDB=async()=>{
    try{
await mongoose.connect(process.env.MONGODB_URI)
console.log("MongoDB connected successfully");
    }
    catch(error){
        console.log("There is an error while connecting to mongodb")
    }
}
export default connectDB;
