import { useAppStore } from "@/components/store";
import { HOST } from "@/utils/constant";
import { createContext, useContext, useEffect, useState } from "react";
import { io } from "socket.io-client";

const SocketContext = createContext(null);

export const UseSocket = () => useContext(SocketContext);

export const SocketProvider = ({ children }) => {
  const [socketInstance, setSocketInstance] = useState(null);
  const { userInfo, addMessages } = useAppStore.getState();

  useEffect(() => {
    if (!userInfo) return;

    const socket = io(HOST, {
      withCredentials: true,
      query: { userId: userInfo._id },
    });

    setSocketInstance(socket);
    socket.on("connect", () => {
      console.log("Socket connected:", socket.id);
    });

    const handleReceiveMessage = (message) => {
      const { selectedChatData, selectedChatType } = useAppStore.getState();

      if (
        selectedChatType &&
        (selectedChatData._id === message.sender._id ||
          selectedChatData._id === message.recipient._id)
      ) {
        console.log("message ", message);
        addMessages(message);
      }
    };

    const handleReceiveChannelMessage = (message) => {
      const {
        selectedChatData,
        selectedChatType,
        addMessages,
      } = useAppStore.getState();

      if (
        selectedChatType !== undefined &&
        selectedChatData._id === message.channelId
      ) {
        addMessages(message);
      }
    };

    socket.on("receiveMessage", handleReceiveMessage);
    socket.on("receive-channel-message", handleReceiveChannelMessage);
    return () => {
      socket.off("receive-channel-message", handleReceiveMessage);
      socket.disconnect();
    };
  }, [userInfo, addMessages]);

  return (
    <SocketContext.Provider value={socketInstance}>
      {children}
    </SocketContext.Provider>
  );
};
