import { useState } from "react";
import { FaRobot } from "react-icons/fa";
import ChatWindow from "./ChatWindow";

const ChatWidget = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {open && <ChatWindow onClose={() => setOpen(false)} />}

      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-50 h-16 w-16 rounded-full bg-blue-600 text-white shadow-2xl hover:bg-blue-700 flex items-center justify-center transition-all duration-300 hover:scale-110"
      >
        <FaRobot size={30} />
      </button>
    </>
  );
};

export default ChatWidget;