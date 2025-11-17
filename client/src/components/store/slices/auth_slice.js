export const createAuthSlice = (set) => ({
  userInfo: null,

  setUserInfo: (newUser) =>
    set(() => ({
      userInfo: { ...newUser }, // completely overwrite
    })),
});
