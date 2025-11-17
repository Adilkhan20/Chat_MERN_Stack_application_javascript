import express from "express";
import AuthMiddleware from "../middleware/AuthMiddleware.js";
import { FileUpload, getMessages } from "../Controllers/MessageController.js";
import multer from "multer";

const MessageRoute = express.Router();
const Upload = multer({ dest: "uploads/files" });

MessageRoute.post("/GetMessagesdetail", AuthMiddleware, getMessages);

MessageRoute.post(
  "/file/uploads",
  AuthMiddleware,
  Upload.single("file"),
  FileUpload
);

export default MessageRoute;
