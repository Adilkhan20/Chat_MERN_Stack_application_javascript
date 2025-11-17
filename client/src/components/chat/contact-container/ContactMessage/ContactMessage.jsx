import { useAppStore } from "@/components/store";
import { apiClient } from "@/lib/apiclient";
import { ChannelMessageGet, GetMessagesdetail, HOST } from "@/utils/constant";
import { AwardIcon } from "lucide-react";
import moment from "moment";
import React, { useEffect, useRef, useState } from "react";
import { IoMdArrowRoundDown, IoMdClose } from "react-icons/io";
import { MdFolderZip } from "react-icons/md";
const ContactMessage = () => {
  const scrollRef = useRef();
  const {
    selectedChatType,
    selectedChatData,
    selectedChatMessages,
    setSelectedChatMessages,
    userInfo,
    setDownloading,
    setDownloadingProgess,
  } = useAppStore();
  const [showImage, setShowImage] = useState(false);
  const [ImageUrl, setImageUrl] = useState(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [selectedChatMessages]);

  useEffect(() => {
    const getMessages = async () => {
      try {
        const response = await apiClient.post(
          GetMessagesdetail,
          { id: selectedChatData._id },
          { withCredentials: true }
        );
        if (response.data) {
          setSelectedChatMessages(response.data.message);
        }
      } catch (error) {
        console.log(error);
      }
    };
    const GetChannelMessage = async () => {
      try {
        const response = await apiClient.get(
          `${ChannelMessageGet}/${selectedChatData._id}`,
          {
            withCredentials: true,
          }
        );
        console.log(response.data.messages);
        if (response.data.messages) {
          setSelectedChatMessages(response.data.messages);
        }
      } catch (error) {
        console.log("error in channel messsages is ", error);
      }
    };

    if (selectedChatType === "contact" && userInfo && selectedChatData?._id) {
      getMessages();
    }
    if (selectedChatType === "channel") {
      GetChannelMessage();
    }
  }, [selectedChatData, selectedChatType, setSelectedChatMessages, userInfo]);

  const Checkimage = (filePath) => {
    const imageRegex =
      /\.(jpg|jpeg|png|gif|bmp|tiff|tif|webp|svg|ico|heic|heif)$/i;
    return imageRegex.test(filePath);
  };

  const downloadFile = async (Url) => {
    setDownloading(true);
    setDownloadingProgess(0);
    const response = await apiClient.get(`${HOST}/${Url}`, {
      responseType: "blob",
      onDownloadProgress: (progressEvent) => {
        const { loaded, total } = progressEvent;
        const percentCompleted = Math.round((loaded * 100) / total);
        setDownloadingProgess(percentCompleted);
        setDownloading(false);
      },
    });
    const urlBlob = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement("a");
    link.href = urlBlob;
    link.setAttribute("download", Url.split("/").pop());
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(urlBlob);
  };

  const renderMessages = () => {
    let lastDate = null;
    return selectedChatMessages.map((message, index) => {
      const messageDate = moment(message.timestamp).format("YYYY-MM-DD");
      const showDate = messageDate !== lastDate;
      lastDate = messageDate;

      return (
        <div
          key={index}
          ref={index === selectedChatMessages.length - 1 ? scrollRef : null}
        >
          {showDate && (
            <div className="text-center text-gray-500 my-2">
              {moment(message.timestamp).format("LL")}
            </div>
          )}
          {selectedChatType === "contact" && renderFunction(message)}
          {selectedChatType === "channel" && renderChannelMessage(message)}
        </div>
      );
    });
  };
  const renderChannelMessage = (message) => {
    const isMine = String(message?.sender?._id) === String(userInfo?._id);

    return (
      <div className={`mt-5 ${isMine ? "text-right" : "text-left"}`}>
        {/* TEXT MESSAGE */}
        {message.messageType === "text" && (
          <div
            className={`p-2 rounded-xl inline-block max-w-[70%] ${
              isMine
                ? "bg-[#2a2b33]/80 text-white"
                : "bg-[#8417ff]/20 text-[#c5a8ff] border border-[#8417ff]/40"
            }`}
          >
            {message.content}
            <span className="text-xs text-gray-400">
              {moment(message.timestamp).format("LT")}
            </span>
          </div>
        )}
        {!isMine && (
          <div className="flex items-center gap-2 mt-1">
            <img
              src={`${HOST}/${message.sender?.image}`}
              className="w-7 h-7 rounded-full object-cover border border-gray-700"
            />
            <span className="text-xs text-gray-400">
              {message.sender?.FirstName}
            </span>
            <span className="text-xs text-gray-400">
              {moment(message.timestamp).format("LT")}
            </span>
          </div>
        )}

        {/* FILE MESSAGE */}
        {message.messageType === "file" && (
          <div
            className={`p-3 rounded-xl inline-block max-w-[70%] ${
              isMine
                ? "bg-[#2a2b33]/80 text-white"
                : "bg-[#8417ff]/20 text-[#c5a8ff] border border-[#8417ff]/40"
            }`}
          >
            {Checkimage(message.fileUrl) ? (
              <img
                src={`${HOST}/${message.fileUrl}`}
                className="w-60 rounded-lg cursor-pointer"
                onClick={() => {
                  setShowImage(true);
                  setImageUrl(message.fileUrl);
                }}
              />
            ) : (
              <div className="flex items-center gap-3">
                <MdFolderZip className="text-3xl" />
                <span>{message.fileUrl.split("/").pop()}</span>
                <IoMdArrowRoundDown
                  className="text-2xl cursor-pointer"
                  onClick={() => downloadFile(message.fileUrl)}
                />
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  console.log(userInfo);
  console.log(selectedChatData);
  const renderFunction = (message) => (
    <div
      className={`mt-5 w-full ${
        message.sender === selectedChatData._id ? "text-left" : "text-right"
      }`}
    >
      {message.messageType === "text" && (
        <div
          className={`p-2 rounded-md inline-block ${
            message.sender !== selectedChatData._id
              ? "bg-[#8417ff]/5 text-[#8417ff]/90 border-[#8417ff]/50"
              : "bg-[#2a2b33]/5 text-white/90 border-[#2a2b33]/50"
          }`}
        >
          {message.content}
        </div>
      )}
      {message.messageType === "file" && (
        <div
          className={`p-2 rounded-md inline-block ${
            message.sender !== selectedChatData?._id
              ? "bg-[#8417ff]/5 text-[#8417ff]/90 border-[#8417ff]/50"
              : "bg-[#2a2b33]/5 text-white/90 border-[#2a2b33]/50"
          }`}
        >
          {Checkimage(message.fileUrl) ? (
            <div
              className="cursor-pointer"
              onClick={() => {
                setShowImage(true);
                setImageUrl(message.fileUrl);
              }}
            >
              <img
                src={`${HOST}/${message.fileUrl}`}
                height={300}
                width={300}
              />
            </div>
          ) : (
            <div className="flex items-center justify-center gap-4 p-2">
              <span className="text-white text-3xl bg-black rounded-full">
                <MdFolderZip />
              </span>
              <span>{message.fileUrl.split("/").pop()}</span>
              <span
                className="p-4 bg-transparent-300 flex justify-center items-center "
                onClick={() => downloadFile(message.fileUrl)}
              >
                <IoMdArrowRoundDown className="text-white border rounded-full hover:bg-purple-500 text-3xl" />
              </span>
            </div>
          )}
        </div>
      )}

      <div className="text-xs text-gray-600">
        {moment(message.timestamp).format("LT")}
      </div>
    </div>
  );

  return (
    <div className="flex-1 w-full p-4 overflow-y-auto bg-gray-900">
      <div className="max-w-3xl mx-auto ">{renderMessages()}</div>

      {showImage && (
        <div className="fixed inset-0 z-[1000] bg-black/80 backdrop-blur-sm flex items-center justify-center p-2 flex-col ">
          <img
            src={`${HOST}/${ImageUrl}`}
            className="max-w-full max-h-full object-contain rounded-lg shadow-lg"
          />
          <div className="bg-transparent-600 p-2 m-2 rounded-md text-white flex flex-row absolute top-0 w-[700px] items-center justify-center">
            <span
              className="p-4 bg-transparent-300 flex justify-center items-center "
              onClick={() => downloadFile(ImageUrl)}
            >
              <IoMdArrowRoundDown className="text-white border rounded-full hover:bg-purple-500 text-3xl" />
            </span>
            <span
              className="p-4 bg-transparent-300 flex justify-center items-center "
              onClick={() => {
                setImageUrl(null);
                setShowImage(false);
              }}
            >
              <IoMdClose className="text-white border rounded-full hover:bg-purple-500 text-3xl" />
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContactMessage;
