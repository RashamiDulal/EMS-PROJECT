import mongoose from 'mongoose';

const connectToDatabase = async (uri) => {
    try {
        // Use the passed URI, or the local backup if URI is missing
        const connectionString = uri || "mongodb://127.0.0.1:27017/ems";
        
        await mongoose.connect(connectionString);
        console.log("✅ Connected to MongoDB successfully");
    } catch (error) {
        console.error("❌ MongoDB connection error:", error.message);
        // Don't crash immediately, let us see the error
    }
};

export default connectToDatabase;