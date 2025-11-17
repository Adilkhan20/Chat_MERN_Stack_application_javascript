import { Server as SocketIoServer } from "socket.io";
import Messages from "./Models/MessageModel.js";
import Channel from "./Models/ChannelModel.js";

const setupSocket = (server) => {
  const io = new SocketIoServer(server, {
    cors: {
      origin: process.env.ORIGIN,
      methods: ["GET", "POST"],
      credentials: true,
    },
  });

  const userSocketMap = new Map();

  const disconnect = (socket) => {
    console.log("clint is disconnect", socket.id);

    for (const [userId, socketId] of userSocketMap.entries()) {
      if (socketId === socket.id) {
        userSocketMap.delete(userId);
        break;
      }
    }
  };

  io.on("connection", (socket) => {
    const userId = socket.handshake.query.userId;

    if (userId) {
      userSocketMap.set(userId, socket.id);
      console.log("user Connected", userId, "with socket id:", socket.id);
    } else {
      console.log("user ID not provided during connection");
    }

    const sendMessage = async (message) => {
      const senderSocketid = userSocketMap.get(message.sender);

      const recipientSocketid = userSocketMap.get(message.recipient);

      const createdMessage = await Messages.create(message);

      const MessageData = await Messages.findById(createdMessage._id)
        .populate("sender", "id email FirstName LastName image color")
        .populate("recipient", "id email FirstName LastName image color");

      if (recipientSocketid) {
        io.to(recipientSocketid).emit("receiveMessage", MessageData);
      }

      if (senderSocketid) {
        io.to(senderSocketid).emit("receiveMessage", MessageData);
      }
    };

    const sendChannelMessage = async (message) => {
      const { channelId, sender, content, messageType, fileUrl } = message;
      const createdMessage = await Messages.create({
        sender,
        recipient: null,
        content,
        messageType,
        fileUrl,
        timestamp: new Date(),
      });

      const messageData = await Messages.findById(createdMessage._id)
        .populate("sender", "id email FirstName LastName image color")
        .exec();

      await Channel.findByIdAndUpdate(channelId, {
        $push: { messages: createdMessage._id },
      });
      const channel = await Channel.findById(channelId).populate("members");
      const finalData = { ...messageData._doc, channelId: channel._id };

      if (channel && channel.members) {
        channel.members.forEach((member) => {
          const memberSocketId = userSocketMap.get(member._id.toString());
          if (memberSocketId) {
            io.to(memberSocketId).emit("receive-channel-message", finalData);
          }
        });
        const adminSocketId = userSocketMap.get(channel.admin._id.toString());
        if (adminSocketId) {
          io.to(adminSocketId).emit("receive-channel-message", finalData);
        }
      }
    };

    socket.on("send-Channel-data", sendChannelMessage);

    socket.on("sendMessage", sendMessage);

    socket.on("disconnect", () => disconnect(socket));
  });
};

export default setupSocket;
