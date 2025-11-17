import Channel from "../Models/ChannelModel.js";
import User from "../Models/UserModel.js";

export const Createchannel = async (req, res, next) => {
  try {
    const { name, members } = req.body;
    const { userid } = req.user;
    const admin = await User.findById(userid);
    if (!admin) {
      return res.status(400).json("admin user is not found in the datebase");
    }

    const validMembers = await User.find({ _id: { $in: members } });
    if (validMembers.length !== members.length) {
      return res.status(400).json("some members is not in the valid user");
    }
    const newChannel = new Channel({ name, members, admin: userid });

    await newChannel.save();

    return res.status(201).json({ channel: newChannel });
  } catch (error) {
    console.log(error);
  }
};

export const GetChannel = async (req, res, next) => {
  try {
    const { userid } = req.user;
    const channels = await Channel.find({
      $or: [{ admin: userid }, { members: userid }],
    }).sort({ updatedAt: -1 });

    return res.status(201).json({ channels });
  } catch (error) {
    console.log(error);
  }
};

export const GetChannelMessages = async (req, res, next) => {
  try {
    const {id } = req.params;
    console.log("get channel messages");
    console.log("chanel id ", id);

    const channel = await Channel.findById(id).populate({
      path: "messages",
      populate: {
        path: "sender",
        select: "FirstName LastName email _id image color",
      },
    });
    console.log(channel);
    if (!channel) {
      return res.status(404).json("channel not found");
    }
    const messages = channel.messages;
    console.log(messages);
    return res.status(200).json({ messages });
  } catch (error) {
    console.log(error);
  }
};
