import React, { useEffect, useState } from "react";
import { Button } from "./components/ui/button";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Auth from "./components/auth/Auth";
import Chat from "./components/chat/Chat";
import Profile from "./components/profile/Profile";
import { useAppStore } from "./components/store";
import { apiClient } from "./lib/apiclient";
import { GetDetail } from "./utils/constant";
const App = () => {
  const [Loading, setLoading] = useState(true);

  const { userInfo, setUserInfo } = useAppStore();
  const PrivateRoute = ({ children }) => {
    const { userInfo } = useAppStore();
    const isauthenticated = !!userInfo;
    return isauthenticated ? children : <Navigate to="/auth" />;
  };
  const AuthRoute = ({ children }) => {
    const { userInfo } = useAppStore();
    const isauthenticated = !!userInfo;
    return isauthenticated ? <Navigate to="/chat" /> : children;
  };

  useEffect(() => {
    const getUserData = async () => {
      try {
        const response = await apiClient.get(GetDetail, {
          withCredentials: true,
        });
        if (response.status === 200) {
          setUserInfo(response.data.user);
          console.log("user data fetched successfully", response.data.user);
        }
      } catch (error) {
        setUserInfo(null);
        console.log("Error from backend:", error);
      } finally {
        setLoading(false);
      }
    };

    if (!userInfo) {
      getUserData();
    } else {
      setLoading(false);
    }
  }, [userInfo]);
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/auth"
          element={
            // <AuthRoute>
            <Auth />
            /* </AuthRoute>  */
          }
        />
        <Route
          path="/chat"
          element={
            // <PrivateRoute>
            <Chat />
            /* </PrivateRoute>  */
          }
        />
        <Route
          path="/profile"
          element={
            // <PrivateRoute>
            <Profile />
            /* </PrivateRoute> */
          }
        />
        <Route path="*" element={<Navigate to="/auth" />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
