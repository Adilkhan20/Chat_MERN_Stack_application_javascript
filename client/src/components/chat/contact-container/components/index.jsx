import React, { useEffect, useState } from "react";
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
import {
  ChannelGetRoute,
  GetAllContactROute,
  SearchTermContact,
} from "@/utils/constant";
import { useAppStore } from "@/components/store";
import { Button } from "@/components/ui/button";
import MultipleSelector from "@/components/ui/MultiSelect";

const CreateChannel = () => {
  const { setSelectedChatType, setSelectedChatData, addChannel } =
    useAppStore();
  const [NewChannelModel, setNewChannelModel] = useState(false);
  const [searchedContacts, setSearchContacts] = useState([]);
  const [AllContact, setAllContact] = useState([]);
  const [SelectedContact, setSelectedContact] = useState([]);
  const [ChannelName, setChannelName] = useState("");

  useEffect(() => {
    const GetAllContact = async () => {
      try {
        const response = await apiClient.get(GetAllContactROute, {
          withCredentials: true,
        });

        setAllContact(response.data.contact);
        console.log(response.data.contact);
      } catch (error) {
        console.log("error");
        console.log(error);
      }
    };

    GetAllContact();
  }, []);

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
    setNewChannelModel(false);
    setSelectedChatType("contact");
    setSelectedChatData(contact);
    setSearchContacts([]);
  };

  const CreateChannel = async () => {
    try {
      const response = await apiClient.post(
        ChannelGetRoute,
        {
          name: ChannelName,
          members: SelectedContact.map((contact) => contact.value),
        },
        {
          withCredentials: true,
        }
      );

      if (response.status === 201) {
        setChannelName("");
        setSelectedContact([]);
        setNewChannelModel(false);
        addChannel(response.data.channel);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Dialog open={NewChannelModel} onOpenChange={setNewChannelModel}>
      <DialogTrigger asChild>
        <div className="text-white p-2 rounded-full hover:bg-gray-800/80 bg-gray-900 shadow-md cursor-pointer transition-all duration-200">
          <FaPlus size={20} />
        </div>
      </DialogTrigger>

      <DialogContent className="bg-gray-900 border border-gray-800 text-white w-[420px] max-h-[520px] rounded-xl p-0 shadow-2xl">
        <DialogHeader className="p-6 pb-4 border-b border-gray-800">
          <DialogTitle className="text-center text-xl font-bold text-white tracking-wide">
            Create New Channel
          </DialogTitle>

          <DialogDescription className="text-center text-gray-400 text-sm">
            Add a channel name and select participants
          </DialogDescription>
        </DialogHeader>

        <div className="px-6 pt-6 pb-4 space-y-4">
          <Input
            placeholder="Enter channel name..."
            className="rounded-lg p-3 w-full bg-gray-800/80 border-gray-700 focus-visible:ring-purple-500 focus-visible:ring-2 focus-visible:ring-offset-0 placeholder-gray-500 text-white"
            onChange={(e) => setChannelName(e.target.value)}
            value={ChannelName}
          />

          <MultipleSelector
            className="rounded-lg bg-gray-800/50 border-gray-700 hover:bg-gray-800 transition-colors"
            defaultOptions={AllContact}
            placeholder="Select contacts..."
            value={SelectedContact}
            onChange={setSelectedContact}
            emptyIndicator={
              <p className="text-center py-4 text-gray-400">No results found</p>
            }
          />
          <Button
            className="bg-purple-700 hover:bg-purple-800 w-full py-3 font-semibold rounded-lg shadow-md transition-all"
            onClick={CreateChannel}
          >
            Create Channel
          </Button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 pb-6 space-y-2 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-gray-900">
          {searchedContacts.map((c) => (
            <div
              onClick={() => HandleSelectedContacted(c)}
              key={c.id}
              className="p-3 rounded-md bg-gray-800/40 hover:bg-gray-800/80 cursor-pointer transition-all border border-gray-800 text-gray-300"
            >
              {c.email}
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CreateChannel;
