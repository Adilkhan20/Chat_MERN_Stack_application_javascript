import { FaUser, FaEnvelope, FaIdCard, FaEdit } from "react-icons/fa";
import { Upload, X } from "lucide-react";
import { useAppStore } from "../store";
import { useState, useRef, useEffect } from "react";
import { apiClient } from "@/lib/apiclient";
import { HOST, ImageUploadRoute, UpdatedProfile } from "@/utils/constant";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const { userInfo, setUserInfo } = useAppStore();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [isHovered, setIsHovered] = useState(false);
  const [image, setImage] = useState(null);
  const [selectedColor, setSelectedColor] = useState("");
  const Navigate = useNavigate();

  useEffect(() => {
    if (userInfo?.profileSetup) {
      setFirstName(userInfo.FirstName);
      setLastName(userInfo.LastName);
    }
  }, [userInfo]);

  useEffect(() => {
    if (userInfo?.image) {
      const imageUrl = userInfo.image.startsWith("http")
        ? userInfo.image
        : `${HOST}/${userInfo.image}`;
      setImage(imageUrl);

      console.log("usereffect", userInfo);
    }
  }, [userInfo]);

  const fileInputRef = useRef(null);
  const handleImageUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);

    try {
      const response = await apiClient.post(ImageUploadRoute, formData, {
        withCredentials: true,
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (response.status === 200 && response.data.image) {
        const updatedUser = { ...userInfo, image: response.data.image };
        setUserInfo(updatedUser);
        setImage(`${HOST}/${response.data.image}`);
        console.log("Updated image URL:", updatedUser.image);
      }
    } catch (error) {
      console.error("Upload error:", error);
    }
  };

  const handleDeleteImage = (e) => {
    e.stopPropagation();
    setImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleImageContainerClick = () => {
    if (!image) {
      fileInputRef.current?.click();
    }
  };

  const validateProfile = () => {
    if (!firstName) {
      toast.error("First name is required");
      return false;
    }
    if (!lastName) {
      toast.error("Last name is required");
    }
    return true;
  };

  const handleSaveAll = async () => {
    if (validateProfile()) {
      try {
        const response = await apiClient.post(
          UpdatedProfile,
          {
            firstName,
            lastName,
            selectedColor,
          },
          { withCredentials: true }
        );

        console.log("Updated data", response.data.user);
        if (response.status == 200) {
          setUserInfo(response.data.user);
          Navigate("/chat");
        }
      } catch (error) {
        console.log("Error updating profile:", error);
        if (error.response && error.response.status === 401) {
          Navigate("/auth");
        }
      }
    }
  };

  const colorOptions = [
    "bg-blue-500",
    "bg-green-500",
    "bg-purple-500",
    "bg-pink-500",
    "bg-orange-500",
    "bg-teal-500",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg border border-gray-200">
        <div className="p-6 pb-4 text-center">
          <h2 className="text-2xl font-bold text-gray-800 flex items-center justify-center gap-2">
            <FaUser className="text-blue-600" />
            User Profile
          </h2>
        </div>

        <div className="p-6 space-y-6">
          <div className="flex flex-col items-center justify-center space-y-4">
            <div
              className={`relative rounded-full cursor-pointer transition-all duration-200 ${
                selectedColor || "bg-gray-200"
              } ${isHovered && !image ? "ring-4 ring-blue-300" : ""}`}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              onClick={handleImageContainerClick}
              style={{
                width: "120px",
                height: "120px",
                background: !selectedColor && !image ? "#e5e7eb" : "",
              }}
            >
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleImageUpload}
                accept="image/*"
                className="hidden"
                image="profile-image"
              />
              {image ? (
                <>
                  <img
                    src={image}
                    alt="Profile"
                    className="w-full h-full rounded-full object-cover"
                  />
                  <button
                    onClick={handleDeleteImage}
                    className="absolute -top-2 -right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600 transition-colors shadow-lg"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  {isHovered && (
                    <div className="absolute inset-0 bg-black bg-opacity-40 rounded-full flex items-center justify-center">
                      <div className="text-center text-white">
                        <X className="w-6 h-6 mx-auto mb-1" />
                        <p className="text-xs">Click to delete</p>
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <>
                  <div className="w-full h-full rounded-full flex items-center justify-center">
                    <FaUser className="w-12 h-12 text-gray-400" />
                  </div>
                  {isHovered && (
                    <div className="absolute inset-0 bg-black bg-opacity-60 rounded-full flex items-center justify-center">
                      <div className="text-center text-white">
                        <Upload className="w-8 h-8 mx-auto mb-1" />
                        <p className="text-xs font-medium">Upload Image</p>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Choose Background Color
              </label>
              <div className="flex gap-2 justify-center flex-wrap">
                {colorOptions.map((color) => (
                  <button
                    key={color}
                    className={`w-8 h-8 rounded-full ${color} border-2 ${
                      selectedColor === color
                        ? "border-gray-800"
                        : "border-transparent"
                    } hover:scale-110 transition-transform`}
                    onClick={() => setSelectedColor(color)}
                  />
                ))}
                <button
                  className="w-8 h-8 rounded-full bg-gray-200 border-2 border-transparent hover:scale-110 transition-transform flex items-center justify-center"
                  onClick={() => setSelectedColor("")}
                >
                  <X className="w-3 h-3 text-gray-600" />
                </button>
              </div>
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <FaEnvelope className="text-gray-500" />
              Email
            </label>
            <div className="flex items-center space-x-2">
              <input
                value={userInfo?.email || "No email available"}
                readOnly
                className="flex h-10 w-full rounded-md border border-gray-300 bg-gray-50 px-3 py-2 text-sm text-gray-600"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <FaIdCard className="text-gray-500" />
              First Name
            </label>
            <div className="flex items-center space-x-2">
              <input
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="Enter your first name"
                className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              {firstName && (
                <button
                  onClick={() => setFirstName("")}
                  className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Last Name Section */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <FaUser className="text-gray-500" />
              Last Name
            </label>
            <div className="flex items-center space-x-2">
              <input
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Enter your last name"
                className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              {lastName && (
                <button
                  onClick={() => setLastName("")}
                  className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Save Button */}
          <div className="flex space-x-3 pt-4">
            <button
              onClick={handleSaveAll}
              className={`flex-1 rounded-md py-2.5 px-4 font-medium flex items-center justify-center gap-2 transition-colors bg-blue-600 hover:bg-blue-700 text-white"
              `}
            >
              <FaEdit className="w-4 h-4" />
              Save All
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
