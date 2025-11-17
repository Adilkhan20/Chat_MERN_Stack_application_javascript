import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlusCircle, faPaperPlane } from "@fortawesome/free-solid-svg-icons";
import { faSmile } from "@fortawesome/free-regular-svg-icons";
import EmojiPicker from "emoji-picker-react";
import { useRef, useState } from "react";
import { useAppStore } from "@/components/store";
import { UseSocket } from "@/context/Socket";
import { apiClient } from "@/lib/apiclient";
import { FileUpload } from "@/utils/constant";

const Contactsend = () => {
  const fileinputRef = useRef();
  const {
    selectedChatData,
    selectedChatType,
    userInfo,
    setUploading,
    setfileUploadProgess,
  } = useAppStore();
  const [message, setMessage] = useState("");
  const [showEmoji, setShowEmoji] = useState(false);
  const socket = UseSocket();

  const handleSend = () => {
    if (selectedChatType === "contact") {
      if (socket) {
        console.log(socket);
        socket.emit("sendMessage", {
          sender: userInfo._id,
          content: message,
          recipient: selectedChatData._id,
          messageType: "text",
          fileUrl: undefined,
        });

        setMessage("");
      }
    } else if (selectedChatType === "channel") {
      socket.emit("send-Channel-data", {
        sender: userInfo._id,
        content: message,
        messageType: "text",
        fileUrl: undefined,
        channelId: selectedChatData._id,
      });
      setMessage("");
    }
  };

  const handleEmojiClick = (emojiData) => {
    setMessage((prevMessage) => prevMessage + emojiData.emoji);
  };

  const toggleEmojiPicker = () => {
    setShowEmoji((prev) => !prev);
  };

  const handleAttachmentClick = () => {
    if (fileinputRef.current) {
      fileinputRef.current.click();
    }
  };

  const handleChangeButton = async (event) => {
    try {
      const file = event.target.files[0];
      if (file) {
        const formData = new FormData();
        formData.append("file", file);
        setUploading(true);
        const response = await apiClient.post(FileUpload, formData, {
          withCredentials: true,
          onUploadProgress: (data) => {
            setfileUploadProgess(Math.round(1000 * data.loaded) / data.total);
          },
        });
        setUploading(false);
        console.log(response.data);
        if (selectedChatType == "contact") {
          setUploading(false);
          socket.emit("sendMessage", {
            sender: userInfo._id,
            content: undefined,
            recipient: selectedChatData._id,
            messageType: "file",
            fileUrl: response.data.filePath,
          });
        } else if (selectedChatType === "channel") {
          socket.emit("send-Channel-data", {
            sender: userInfo._id,
            content: message,
            messageType: "file",
            fileUrl: response.data.filePath,
            channelId: selectedChatData._id,
          });
          setMessage("");
        }
      }
      setMessage("");
    } catch (error) {
      setUploading(false);
      console.log(error);
    }
  };

  return (
    <div className="w-full bg-gray-800 p-4 border-t border-gray-700 relative">
      {showEmoji && (
        <div className="absolute bottom-full mb-2 left-4 z-10">
          <EmojiPicker
            theme="dark"
            searchDisabled
            onEmojiClick={handleEmojiClick}
          />
        </div>
      )}

      <div className="flex items-center space-x-4">
        <button
          className="text-gray-400 hover:text-white"
          onClick={handleAttachmentClick}
        >
          <FontAwesomeIcon icon={faPlusCircle} className="text-xl" />
        </button>

        <button
          className="text-gray-400 hover:text-yellow-300"
          onClick={toggleEmojiPicker}
        >
          <FontAwesomeIcon icon={faSmile} className="text-xl" />
        </button>

        <input
          type="file"
          className="hidden"
          ref={fileinputRef}
          onChange={handleChangeButton}
        />

        <div className="flex-1 bg-gray-700 rounded-lg">
          <input
            type="text"
            placeholder="Type a message"
            className="w-full bg-transparent border-none outline-none py-3 px-4 text-white placeholder-gray-400"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </div>
        <button
          className="text-blue-400 hover:text-blue-300"
          onClick={handleSend}
        >
          <FontAwesomeIcon icon={faPaperPlane} className="text-xl" />
        </button>
      </div>
    </div>
  );
};

export default Contactsend;
