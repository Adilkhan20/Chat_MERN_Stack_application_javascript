import { response } from "express";
import Messages from "../Models/MessageModel.js";

import { mkdirSync, renameSync } from "fs";
export const getMessages = async (req, res, next) => {
  try {
    const user1 = req.user.userid;
    const user2 = req.body.id;

    console.log("both id are ", user1, user2);

    if (!user1 || !user2) {
      return res.status(400).json("both user id are required");
    }

    const message = await Messages.find({
      $or: [
        { sender: user1, recipient: user2 },
        { sender: user2, recipient: user1 },
      ],
    }).sort({ timestamp: 1 });

    return res.status(200).json({ message });
  } catch (error) {
    console.log(error);
  }
};

export const FileUpload = async (req, res, next) => {
  try {
    console.log(req.file);
    if (!req.file) {
     return  res.status(400).json("file is required for upload");
    }

    const date = Date.now();

    let fileDir = `uploads/files/${date}`;

    let fileName = `${fileDir}/${req.file.originalname}`;

    mkdirSync(fileDir, { recursive: true });

    renameSync(req.file.path, fileName);

    return res.status(200).json({ filePath: fileName });
  } catch (error) {
    res.status(500).json({ error });

    console.log(error);
  }
};
