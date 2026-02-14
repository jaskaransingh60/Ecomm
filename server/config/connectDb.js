import mongoose from "mongoose";
import dotenv from "dotenv"
dotenv.config()
if(!process.env.MONGODB_URI){
    throw new Error(
        "Provide MONGO_URI "
    )
}
async function connectDb(){
    try {
        await mongoose.connect(process.env.MONGODB_URI)
        console.log("Database connected successfully");
    } catch (error) {
        console.log("Error while connecting to database",error);
    }
}

export default connectDb;