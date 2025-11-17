import React from "react";
import { useAppStore } from "./store";
import { HOST } from "@/utils/constant";

const ContactList = ({ isChannel = false, contacts }) => {
  const {
    selectedChatData,
    setSelectedChatData,
    setSelectedChatType,
    setSelectedChatMessages,
  } = useAppStore();

  console.log(contacts);

  const handleClick = (contact) => {
    if (isChannel) setSelectedChatType("channel");
    else setSelectedChatType("contact");

    setSelectedChatData(contact);

    if (selectedChatData && selectedChatData._id !== contact._id) {
      setSelectedChatMessages([]);
    }
  };

  return (
    <div className="mt-5 space-y-3 px-3">
      {contacts.map((contact) => {
        const isSelected =
          selectedChatData && selectedChatData._id === contact._id;

        return (
          <div
            onClick={() => handleClick(contact)}
            key={contact._id}
            className={`
              flex items-center  p-1 gap-4 rounded-xl cursor-pointer transition-all
              border shadow-sm
              ${
                isSelected
                  ? "bg-purple-600/80 border-purple-500 text-white shadow-lg"
                  : "bg-gray-800 border-gray-700 hover:bg-gray-700 text-gray-300"
              }
            `}
          >
            <div className="w-12 h-12 rounded-full overflow-hidden border border-gray-600">
              {!isChannel && (
                <img
                  src={`${HOST}/${contact.image}`}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              )}
              {isChannel && (
                <img
                  src="data:image/jpeg;base64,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"
                  alt="youtube"
                  className="w-full h-full object-cover"
                />
              )}
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-semibold">
                {contact.FirstName} {contact.LastName} {contact.name}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ContactList;
