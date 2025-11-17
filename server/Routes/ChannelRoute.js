import { Router } from "express";
import AuthMIddleware from "../middleware/AuthMiddleware.js";
import {
  Createchannel,
  GetChannel,
  GetChannelMessages,
} from "../Controllers/ChannelController.js";

const ChannelRoutes = Router();

ChannelRoutes.post("/create-channel", AuthMIddleware, Createchannel);
ChannelRoutes.get("/get-channel", AuthMIddleware, GetChannel);
ChannelRoutes.get("/get-channel-messages/:id", AuthMIddleware, GetChannelMessages);

export default ChannelRoutes;
