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
        className="fixed bottom-6 right-6 bg-blue-600 hover:bg-blue-700 text-white p-5 rounded-full shadow-xl z-50"
      >
        <FaRobot size={28} />
      </button>
    </>
  );
};

export default ChatWidget;