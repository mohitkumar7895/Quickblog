import mongoose from "mongoose";

const connectDB = async () => {
  try {
    mongoose.connection.on('connected', () =>
      console.log("✅ Database Connected")
    );
    await mongoose.connect(process.env.MONGO_URI); // Don't append /quickblog again
  } catch (error) {
    console.log("❌ MongoDB connection error:", error.message);
  }
};

export default connectDB;
