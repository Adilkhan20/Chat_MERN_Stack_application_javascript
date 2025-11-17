export const HOST = import.meta.env.VITE_Server_URL; // example: http://localhost:5000
export const Auth_API = `${HOST}/api/chat`;
export const signup = `${Auth_API}/signUp`;
export const Login = `${Auth_API}/login`;
export const GetDetail = `${Auth_API}/Getdetail`;
export const UpdatedProfile = `${Auth_API}/UpdateProfile`;
export const ImageUploadRoute = `${Auth_API}/upload/profiles`;
export const LogoutProfile = `${Auth_API}/LogoutProfile`;
export const SearchTermContact = `${Auth_API}/SearchContact`;

export const ContactRoute = `/api/user`;
export const ContactMessage = `/api/contact`;

export const GetContactDetailMessage = `${ContactMessage}/GetContactDetail`;

export const GetMessagesdetail = `${ContactRoute}/GetMessagesdetail`;

export const FileUpload = `${ContactRoute}/file/uploads`;

export const GetAllContactROute = `${ContactMessage}/get-all-contact`;

export const Channel = `/api/channel`;
export const ChannelGetRoute = `${Channel}/create-channel`;

export const ChannelFetch = `${Channel}/get-channel`;

export const ChannelMessageGet = `${Channel}/get-channel-messages`;
