export const createChatSlice = (set, get) => ({
  selectedChatType: undefined,
  selectedChatData: undefined,
  selectedChatMessages: [],
  directMessages: [],
  isUploading: false,
  isDownloading: false,
  fileUploadProgress: 0,
  fileDownloadingProgess: 0,
  channels: [],
  setChannels: (channels) =>
    set({
      channels,
    }),

  setUploading: (isUploading) => set({ isUploading }),
  setDownloading: (isDownloading) => set({ isDownloading }),
  setfileUploadProgess: (fileUploadProgress) => set({ fileUploadProgress }),
  setDownloadingProgess: (fileDownloadingProgess) =>
    set({ fileDownloadingProgess }),

  setSelectedChatType: (selectedChatType) => set({ selectedChatType }),

  setSelectedChatData: (selectedChatData) => set({ selectedChatData }),

  setSelectedChatMessages: (selectedChatMessages) =>
    set({ selectedChatMessages }),
  setDirectMessages: (directMessages) => set({ directMessages }),

  closeChat: () => {
    set({
      selectedChatData: undefined,
      selectedChatType: undefined,
      selectedChatMessages: [],
    });
  },

  addChannel: (channel) => {
    const channels = get().channels;
    set({ channels: [channel, ...channels] });
  },
  addMessages: (message) => {
    const selectedChatMessages = get().selectedChatMessages;
    const selectedChatType = get().selectedChatType;

    set({
      selectedChatMessages: [
        ...selectedChatMessages,
        {
          ...message,
          recipient:
            selectedChatType === "channel"
              ? message.recipient
              : message.recipient._id,
          sender:
            selectedChatType === "channel"
              ? message.sender
              : message.sender._id,
        },
      ],
    });
  },
  addChannelInChannelList: (message) => {
    const channels = get().channels;
    const data = channels.find((channel) => channel.id === message.channelId);
    const index = channels.findIndex(
      (channel) => channel.id === message.channelId
    );
    if (index !== 1 && index !== undefined) {
      channels.splice(index, 1);
      channels.unshift(data);
    }
  },
});
