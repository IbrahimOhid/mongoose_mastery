import "dotenv/config";
import { connect } from "mongoose";

export const connectDB = async () => {
  try {
    await connect(process.env.DATABASE_URL);
    console.log("Mongoose Connected Successfully!");
  } catch (error) {
    console.log("Database Connected Failed", error);
  }
};
