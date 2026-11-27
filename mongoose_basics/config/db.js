import "dotenv/config";
import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.DATABASE_URL);
    console.log("Mongoose Connected Successfully!");
  } catch (error) {
    console.log("Database Connected Failed", error);
  }
};
