import { group, timeStamp } from "console";
import Messages from "../Models/MessageModel.js";
import User from "../Models/UserModel.js";
import mongoose from "mongoose";
export const ContactDetail = async (req, res, next) => {
  try {
    let { userid } = req.user;
    userid = new mongoose.Types.ObjectId(userid);

    const contacts = await Messages.aggregate([
      {
        $match: {
          $or: [
            {
              sender: userid,
            },
            { recipient: userid },
          ],
        },
      },
      {
        $sort: { timestamp: -1 },
      },
      {
        $group: {
          _id: {
            $cond: {
              if: {
                $eq: ["$sender", userid],
              },
              then: "$recipient",
              else: "$sender",
            },
          },
          lastMessageTime: { $first: "$timestamp" },
        },
      },
      {
        $lookup: {
          from: "users",
          localField: "_id",
          foreignField: "_id",
          as: "contactInfo",
        },
      },
      {
        $unwind: "$contactInfo",
      },
      {
        $project: {
          _id: 1,
          lastMessageTime: 1,
          email: "$contactInfo.email",
          FirstName: "$contactInfo.FirstName",
          LastName: "$contactInfo.LastName",
          image: "$contactInfo.image",
          color: "$contactInfo.color",
        },
      },
      {
        $sort: {
          lastMessageTime: -1,
        },
      },
    ]);

    return res.status(200).json({ contacts });
  } catch (error) {
    res.status(400).json({ error });
  }
};

export const GetContact = async (req, res, next) => {
  try {
    const users = await User.find(
      {
        _id: {
          $ne: req.userid,
        },
      },
      "FirstName LastName _id email"
    );

    const contact = users.map((user) => ({
      label: user.FirstName ? `${user.FirstName} ${user.LastName}` : user.email,
      value: user._id,
    }));

    console.log(contact);

    return res.status(200).json({ contact });
  } catch (error) {
    res.status(400).json({ error });
  }
};
