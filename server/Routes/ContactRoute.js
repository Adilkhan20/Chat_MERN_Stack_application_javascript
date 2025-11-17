import express, { Router } from "express";
import AuthMiddleware from "../middleware/AuthMiddleware.js";
import { ContactDetail, GetContact } from "../Controllers/ContactController.js";
const ContactRoute = express.Router();

ContactRoute.get("/GetContactDetail", AuthMiddleware, ContactDetail);

ContactRoute.get("/get-all-contact", AuthMiddleware, GetContact);

export default ContactRoute;
