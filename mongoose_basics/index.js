import express from "express";
import "dotenv/config";
import { connectDB } from "./config/db.js";
import { router } from "./routes/userRouters.js";
import  cors  from "cors";

const app = express(); 
const port = process.env.PORT || 3000;
//middleware
app.use(express.json());
app.use(cors());

connectDB();

// router
app.use("/api/v1/users", router);

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
