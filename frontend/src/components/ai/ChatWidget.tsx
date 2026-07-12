import { useState } from "react";

const ChatWidget = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          zIndex: 99999,
          background: "red",
          color: "white",
          padding: "20px",
          borderRadius: "10px",
          fontWeight: "bold",
        }}
      >
        CHAT WIDGET LOADED
      </div>
    </>
  );
};

export default ChatWidget;