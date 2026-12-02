import express from "express";
import mongoose from "mongoose";
import cors from "cors";
// import dns from "node:dns";
import dotenv from "dotenv";
import helpdeskRoute from "./routes/helpdeskRoute.js";
import logRoutes from "./routes/login.js";
dotenv.config({path: "./.env"});
// dns.setServers(['8.8.8.8', '8.8.4.4'])

const app = express();

async function connectToMongoDB() {
  try {
    await mongoose.connect(`mongodb+srv://dbAdmin:${process.env.DB_PASS}@cluster0.nu67agr.mongodb.net/Helpdesk`
);
    console.log("Connected to MongoDB");
  } catch (err) {
    console.error("MongoDB connection failed:", err);
  }
}

async function disconnectFromMongoDB() {
  await mongoose.connection.close();
  console.log("Disconnected from MongoDB");
}

app.listen(5000, () => {
  console.log("Server running on port 5000");
});

connectToMongoDB();

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));
app.use(express.json());
app.use("/api", helpdeskRoute, logRoutes);
