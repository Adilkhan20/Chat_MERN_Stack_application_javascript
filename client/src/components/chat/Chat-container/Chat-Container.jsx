import { useAppStore } from "@/components/store";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { apiClient } from "@/lib/apiclient";
import {
  ChannelFetch,
  GetContactDetailMessage,
  HOST,
  LogoutProfile,
} from "@/utils/constant";
import { LogOut, Pencil } from "lucide-react";
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import NewDm from "./components/NewDm";
import ContactList from "@/components/ContactList";
import CreateChannel from "../contact-container/components";

const ChatContainer = () => {
  const navigate = useNavigate();
  const {
    userInfo,
    setDirectMessages,
    directMessages,
    setChannels,
    channels,
    setUserInfo,
  } = useAppStore();
  console.log(userInfo);
  useEffect(() => {
    const getContactMessage = async () => {
      try {
        const response = await apiClient.get(GetContactDetailMessage, {
          withCredentials: true,
        });
        console.log(response);
        if (response.status === 200) {
          setDirectMessages(response.data.contacts);
        }
      } catch (error) {
        console.log(error);
      }
    };

    const GetChannels = async () => {
      try {
        const response = await apiClient.get(ChannelFetch, {
          withCredentials: true,
        });
        console.log(response.data.channels);
        if (response.status === 201) {
          setChannels(response.data.channels);
        }
      } catch (error) {
        console.log(error);
      }
    };

    GetChannels();
    getContactMessage();
  }, [setChannels, setDirectMessages]);

  const HandleEdit = () => {
    navigate("/profile");
  };

  const LogoutHandle = async () => {
    try {
      const response = await apiClient.get(LogoutProfile, {
        withCredentials: true,
      });
      console.log(response.status);
      if (response.status === 200) {
        setUserInfo(null);
        navigate("/auth");
        toast.error("logout successfully");
      }
    } catch (e) {
      console.log(e);
    }
  };
  return (
    <div className="flex flex-col h-screen overflow-hidden md:w-[30vw] lg:w-[30vw] xl:w-[20vw] bg-gray-800 text-gray-100 border-r border-gray-700 w-full">
      <div className="flex-grow overflow-y-auto">
        <div className="pt-3">
          <Logo />
        </div>
        <div className="my-5 px-4">
          <div className="flex items-center justify-between">
            <Title text={"Direct Messages"} />
            <NewDm />
          </div>
        </div>
        <div>
          <ContactList contacts={directMessages} />
        </div>
        <div className="my-5 px-4">
          <div className="flex items-center justify-between">
            <Title text={"Channels"} />
            <CreateChannel />
          </div>
          <div>
            <ContactList contacts={channels} isChannel={true} />
          </div>
        </div>
      </div>

      <div className="flex-shrink-0 flex items-center justify-between p-3 bg-gray-900 border-t border-gray-700">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full border-2 border-blue-500 bg-gray-200 flex-shrink-0">
            <img
              src={`${HOST}/${userInfo?.image}`}
              alt="Profile"
              className="w-full h-full rounded-full object-cover"
            />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-white truncate">
              {userInfo?.FirstName} {userInfo?.LastName}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Pencil
                  className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer"
                  onClick={HandleEdit}
                />
              </TooltipTrigger>
              <TooltipContent>
                <p>Edit Profile</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <LogOut
                  className="w-5 h-5 text-red-500 hover:text-red-400 cursor-pointer"
                  onClick={LogoutHandle}
                />
              </TooltipTrigger>
              <TooltipContent>
                <p>Log Out</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </div>
    </div>
  );
};

export default ChatContainer;

const Logo = () => {
  return (
    <div className="flex p-4 justify-start items-center gap-2">
      <svg
        id="logo-38"
        width="78"
        height="32"
        viewBox="0 0 78 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M55.5 0H77.5L58.5 32H36.5L55.5 0Z"
          className="ccustom"
          fill="#8338ec"
        ></path>
        <path
          d="M35.5 0H51.5L32.5 32H16.5L35.5 0Z"
          className="ccompli1"
          fill="#975aed"
        ></path>
        <path
          d="M19.5 0H31.5L12.5 32H0.5L19.5 0Z"
          className="ccompli2"
          fill="#a16ee8"
        ></path>
      </svg>
      <span className="text-3xl font-semibold text-white">Syncronus</span>
    </div>
  );
};

const Title = ({ text }) => {
  return (
    <h6 className="uppercase tracking-widest text-white/90 font-light text-sm cursor-pointer hover:text-yellow-300">
      {text}
    </h6>
  );
};
