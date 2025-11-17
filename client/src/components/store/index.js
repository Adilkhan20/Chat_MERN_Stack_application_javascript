import { create } from "zustand";
import { persist } from "zustand/middleware";
import { createAuthSlice } from "./slices/auth_slice";
import { createChatSlice } from "./slices/contact_slice";

export const useAppStore = create(
  persist(
    (set, get) => ({
      ...createAuthSlice(set, get),
      ...createChatSlice(set, get),
    }),
    {
      name: "app-storage", // localStorage me key
      partialize: (state) => ({
        // specify which state to persist
        userInfo: state.userInfo,
        selectedChatData: state.selectedChatData,
        selectedChatType: state.selectedChatType,
        selectedChatMessages: state.selectedChatMessages,
      }),
    }
  )
);
