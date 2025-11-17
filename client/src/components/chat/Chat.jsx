import React, { useEffect } from "react";
import { useAppStore } from "../store";
import { Navigate, useNavigate } from "react-router-dom";
import ChatContainer from "./Chat-container/Chat-Container";
import Contactcontainer from "./contact-container/Contact-container";
import EmptyContainer from "./empty-chat-container/EmptyContainer";
const Chat = () => {
  const navigate = useNavigate();

  const {
    userInfo,
    selectedChatType,
    isUploading,
    isDownloading,
    fileUploadProgress,
    fileDownloadingProgess,
  } = useAppStore();
  useEffect(() => {
    if (!userInfo || Object.keys(userInfo).length === 0) {
      navigate("/auth");
    } else if (!userInfo.profileSetup) {
      navigate("/profile");
    }
  }, [userInfo]);

  console.log(selectedChatType);
  return (
    <div className="flex justify-between  w text-white p-0 h-[100vh] m-0">
      {isUploading && (
        <div className=" h-[100vh] w-[100vw] fixed top-0 left-0 bg-black flex items-center justify-center flex-col gap-5 backdrop:blur-lg z-10 ">
          <h5 className="text-5xl animate-pulse">uploading file</h5>
          {fileUploadProgress}
        </div>
      )}
      {isDownloading && (
        <div className=" h-[100vh] w-[100vw] fixed top-0 left-0 bg-black flex items-center justify-center flex-col gap-5 backdrop:blur-lg z-10 ">
          <h5 className="text-5xl animate-pulse">download file </h5>
          {fileDownloadingProgess}
        </div>
      )}

      <ChatContainer></ChatContainer>
      {selectedChatType === undefined ? (
        <EmptyContainer />
      ) : (
        <Contactcontainer />
      )}
    </div>
  );
};

export default Chat;
