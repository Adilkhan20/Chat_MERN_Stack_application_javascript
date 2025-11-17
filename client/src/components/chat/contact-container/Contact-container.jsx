// Contactcontainer.js
import React from "react";
import ContactHeader from "./ContactHeader/ContactHeader";
import ContactMessage from "./ContactMessage/ContactMessage";
import Contactsend from "./ContactSendMsg/Contactsend";

const Contactcontainer = () => {
  return (
    <div className="bg-gray-900 w-full h-full flex flex-col justify-between items-center text-white">
      <ContactHeader />
      <ContactMessage />
      <Contactsend />
    </div>
  );
};

export default Contactcontainer;
