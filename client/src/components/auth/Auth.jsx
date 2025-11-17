import React, { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { toast } from "sonner";
import { apiClient } from "@/lib/apiclient";
import { Login, signup } from "@/utils/constant";
import { Navigate, useNavigate } from "react-router-dom";
import { useAppStore } from "../store";

const Auth = () => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [email, setEmail] = useState("");
  const Navigate = useNavigate();
  const { setUserInfo } = useAppStore();

  const vadidateLogin = () => {
    if (!email.length) {
      toast.error("Email is required");
      return false;
    }

    if (!password.length) {
      toast.error("passwords is required");
      return false;
    }
    return true;
  };

  const validateSignUp = () => {
    if (!email.length) {
      toast.error("Email is required");
      return false;
    }

    if (!password.length) {
      toast.error("passwords is required");
      return false;
    }

    if (password !== confirmPassword) {
      toast.error("password do not match");
      return false;
    }
    return true;
  };

  const SignupHandle = async () => {
    try {
      if (validateSignUp()) {
        const response = await apiClient.post(
          signup,
          {
            email,
            password,
            confirmPassword,
          },
          { withCredentials: true }
        );
        console.log(response.status);

        if (response.status === 201) {
          setUserInfo(response.data.user);
          Navigate("/profile");
        }
        alert("done");
        setConfirmPassword("");
        setEmail("");
        setPassword("");
      }
    } catch (error) {
      console.log("error", error);
      toast.error("Signup failed. Please try again.");
    }
  };
  const InputHandle = async () => {
    try {
      if (!vadidateLogin()) return;
      const response = await apiClient.post(
        Login,
        {
          email,
          password,
        },
        { withCredentials: true }
      );
      console.log(response.data.user._id);
      if (response.data.user._id) {
        setUserInfo(response.data.user);
        if (response.data.user.profileSetup) {
          Navigate("/chat");
          toast.success("user has been successfully loggedin");
        } else {
          Navigate("/profile");
        }
      }
      setConfirmPassword("");
      setEmail("");
      setPassword("");
    } catch (error) {
      console.log("error", error);
      toast.error("Signup failed. Please try again.");
    }
  };

  return (
    <div className="h-[100vh] w-[100vw] flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="h-[85vh] bg-white/95 backdrop-blur-sm border border-white/20 text-opacity-90 shadow-2xl shadow-blue-500/10 w-[85vw] md:w-[75vw] lg:w-[65vw] xl:w-[55vw] rounded-3xl grid xl:grid-cols-2 overflow-hidden">
        <div className="flex items-center justify-center flex-col p-8">
          <div className="flex items-center justify-center mb-8">
            <h1 className="text-5xl font-bold md:text-6xl bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              welcome
            </h1>
          </div>
          <div className="w-full max-w-md">
            <Tabs
              defaultValue="Login"
              className="w-full px-6 mt-6 flex flex-col items-center justify-center"
            >
              <TabsList className="bg-gray-100/80 rounded-2xl p-1 w-full border border-gray-200/50">
                <TabsTrigger
                  value="Login"
                  className="data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-blue-600 text-gray-600 rounded-xl w-full py-3 font-medium transition-all duration-200"
                >
                  Login
                </TabsTrigger>
                <TabsTrigger
                  className="data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-blue-600 text-gray-600 rounded-xl w-full py-3 font-medium transition-all duration-200"
                  value="SignUp"
                >
                  Sign Up
                </TabsTrigger>
              </TabsList>
              <TabsContent value="Login" className="w-full mt-8">
                <div className="space-y-4 p-6 bg-gray-50/50 rounded-2xl border border-gray-200/30 gap-px-4 flex flex-col">
                  <Input
                    type="email"
                    placeholder="enter your Gmail"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <Input
                    type="password"
                    placeholder="enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <Button
                    className="w-full p-2 text-white border-l-destructive bg-blue-500"
                    onClick={InputHandle}
                  >
                    Login
                  </Button>
                </div>
              </TabsContent>
              <TabsContent value="SignUp" className="w-full mt-8 ">
                <div className="space-y-4 p-6 bg-gray-50/50 rounded-2xl border border-gray-200/30">
                  <Input
                    type="email"
                    placeholder="enter your Gmail"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <Input
                    type="password"
                    placeholder="enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <Input
                    type="password"
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                  <Button
                    className="w-full p-2 text-white border-l-destructive bg-blue-500"
                    onClick={SignupHandle}
                  >
                    SignUp
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
        <div className="hidden xl:flex items-center justify-center bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl m-4">
          <div className="text-white text-center p-8">
            <div className="w-24 h-24 bg-white/20 rounded-3xl mx-auto mb-6 flex items-center justify-center backdrop-blur-sm">
              <span className="text-3xl">✨</span>
            </div>
            <h2 className="text-3xl font-bold mb-4">Join Our Community</h2>
            <p className="text-blue-100 text-lg">
              Discover amazing features and connect with others
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Auth;
