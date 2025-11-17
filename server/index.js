import cookieParser from "cookie-parser";
import express from "express";
import mongoose, { get, Mongoose } from "mongoose";
import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import Router from "./Routes/AuthRoute.js";
import setupSocket from "./socket.js";
import MessageRoute from "./Routes/MessageRoute.js";
import ContactRoute from "./Routes/ContactRoute.js";
import ChannelRoutes from "./Routes/ChannelRoute.js";
const app = express();
const PORT = process.env.PORT || 5000;
const databaseurl = process.env.DATABASE_URL;

app.use(
  cors({
    origin: process.env.ORIGIN,
    method: ["get", "post", "put", "delete", "patch"],
    credentials: true,
  })
);

app.use("/uploads/profiles", express.static("uploads/profiles"));
app.use("/uploads/files", express.static("uploads/files"));

app.use(cookieParser());
app.use(express.json());
app.use("/api/chat", Router);
app.use("/api/user", MessageRoute);
app.use("/api/contact", ContactRoute);
app.use("/api/channel", ChannelRoutes);

const server = app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

setupSocket(server);

mongoose
  .connect(databaseurl)
  .then(() => {
    console.log("Connected to the database");
  })
  .catch((error) => {
    console.error("Database connection error:", error);
  });
