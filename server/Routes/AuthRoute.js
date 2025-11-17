import {
  login,
  signup,
  GetDetail,
  UpdateProfile,
  ImageUploadRoute,
  LogoutProfile,
  SearchTerm,
} from "../Controllers/AuthController.js";
import express from "express";
import AuthMiddleware from "../middleware/AuthMiddleware.js";
import multer from "multer";

const Router = express.Router();

const upload = multer({ dest: "uploads/profiles" });

Router.post("/signUp", signup);

Router.post("/login", login);

Router.get("/Getdetail", AuthMiddleware, GetDetail);

Router.post("/UpdateProfile", AuthMiddleware, UpdateProfile);
Router.post(
  "/upload/profiles",
  AuthMiddleware,
  upload.single("image"),
  ImageUploadRoute
);
Router.get("/LogoutProfile", AuthMiddleware, LogoutProfile);
Router.post("/SearchContact", AuthMiddleware, SearchTerm);

export default Router;
