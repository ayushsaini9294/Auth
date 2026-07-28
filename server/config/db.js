import mongoose from "mongoose";

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Connected");

    } catch (error) {
        console.log("MongoDB connection failed:", error.message, "| Code:", error.code);
        setTimeout(connectDB, 5000);
    }
};

export default connectDB;