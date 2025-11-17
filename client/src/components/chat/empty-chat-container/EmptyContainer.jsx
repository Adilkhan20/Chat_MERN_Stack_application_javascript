import Lottie from "react-lottie";
import BoxAnimation from "../Animation/BoxAnimation";
import { Animation } from "@/utils/utils";

const EmptyContainer = () => {
  return (
    <div className="flex-1 bg-gray-800 flex flex-col justify-center items-center w-full p-4">
      <BoxAnimation />
      <div className="flex flex-col items-center mt-10 text-center">
        <h3 className="text-3xl lg:text-4xl text-white/90 popins-medium">
          Hi<span className="text-purple-500">!</span> Welcome to{" "}
          <span className="text-purple-500">Syncronus</span>
        </h3>
        <p className="text-lg text-gray-400 mt-2">
          Select a chat to start messaging.
        </p>
      </div>
    </div>
  );
};

export default EmptyContainer;
