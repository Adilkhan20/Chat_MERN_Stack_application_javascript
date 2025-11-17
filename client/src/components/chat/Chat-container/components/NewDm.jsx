import React, { useState } from "react";
import { FaPlus } from "react-icons/fa";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { apiClient } from "@/lib/apiclient";
import { SearchTermContact } from "@/utils/constant";
import { useAppStore } from "@/components/store";

const NewDm = () => {
  const { setSelectedChatType, setSelectedChatData } = useAppStore();
  const [OpenNewContactModel, setOpenNewContactModel] = useState(false);
  const [searchedContacts, setSearchContacts] = useState([]);

  const SearchContact = async (SearchTerm) => {
    try {
      if (SearchTerm.trim() === "") {
        setSearchContacts([]);
        return;
      }

      const response = await apiClient.post(
        SearchTermContact,
        { SearchTerm },
        {
          withCredentials: true,
        }
      );

      if (response.status === 200 && response.data.contacts) {
        setSearchContacts(response.data.contacts);
      }
    } catch (error) {
      console.log("error in contact is ", error);
      setSearchContacts([]);
    }
  };
  const HandleSelectedContacted = (contact) => {
    setOpenNewContactModel(false);
    setSelectedChatType("contact");
    setSelectedChatData(contact);
    setSearchContacts([]);
  };

  return (
    <Dialog open={OpenNewContactModel} onOpenChange={setOpenNewContactModel}>
      <DialogTrigger asChild>
        <div className="text-white p-2 rounded-full hover:bg-gray-700 cursor-pointer transition-colors duration-200">
          <FaPlus size={20} />
        </div>
      </DialogTrigger>
      <DialogContent className="bg-gray-950 border-gray-800 text-white w-[400px] max-h-[500px] flex flex-col p-0">
        <DialogHeader className="p-6 pb-4 border-b border-gray-800">
          <DialogTitle className="text-center text-xl font-semibold">
            contact list
          </DialogTitle>
          <DialogDescription className="text-center text-gray-400">
            Search by email to start a conversation.
          </DialogDescription>
        </DialogHeader>
        <div className="px-6 pt-6 pb-4">
          <Input
            placeholder="search contacts"
            className="rounded-lg p-3 w-full bg-gray-800 border-gray-700 text-white placeholder-gray-500 focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-0 focus-visible:border-none"
            onChange={(e) => SearchContact(e.target.value)}
          />
        </div>
        <div className="flex-1 overflow-y-auto px-6 pb-6 space-y-2">
          {searchedContacts.map((c) => (
            <div
              onClick={() => HandleSelectedContacted(c)}
              key={c.id}
              className="p-3 rounded-md hover:bg-gray-800 cursor-pointer transition-colors"
            >
              {" "}
              {c.email}
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default NewDm;
