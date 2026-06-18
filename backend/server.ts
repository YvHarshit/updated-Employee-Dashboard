import cors from "cors";
import dotenv from "dotenv";
import express, { type Application } from "express";
import mongoose from "mongoose";
import userRoutes from "./routes/user.routes.js";

dotenv.config();

const app: Application = express();

app.use(cors());
app.use(express.json());

app.use("/api", userRoutes);

mongoose.connect(process.env.MONGO_URL as string)
  .then(() => console.log("MongoDB Connected"))
  .catch((err: Error) => console.error(err));

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
