import { useState } from "react";
import api from "../../services/api";

type Props = {
  onClose: () => void;
};

const ChatWindow = ({ onClose }: Props) => {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<
    { sender: string; text: string }[]
  >([]);

  const sendMessage = async () => {
    if (!question.trim()) return;

    const userMessage = {
      sender: "You",
      text: question,
    };

    setMessages((prev) => [...prev, userMessage]);

    try {
      const res = await api.post("/chat", {
        question,
      });

      const aiMessage = {
        sender: "AI",
        text: res.data.answer,
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          sender: "AI",
          text: "Unable to connect to backend.",
        },
      ]);
    }

    setQuestion("");
  };

  return (
    <div className="fixed bottom-24 right-6 w-96 h-[600px] bg-slate-900 rounded-2xl shadow-2xl border border-slate-700 flex flex-col z-50">

      {/* Header */}

      <div className="flex justify-between items-center p-4 border-b border-slate-700">
        <h2 className="text-white font-bold text-xl">
          🤖 Ask My AI
        </h2>

        <button
          onClick={onClose}
          className="text-white"
        >
          ✕
        </button>
      </div>

      {/* Messages */}

      <div className="flex-1 overflow-y-auto p-4 space-y-4">

        {messages.map((msg, index) => (
          <div key={index}>
            <p className="text-blue-400 font-semibold">
              {msg.sender}
            </p>

            <p className="text-white whitespace-pre-wrap">
              {msg.text}
            </p>
          </div>
        ))}

      </div>

      {/* Input */}

      <div className="border-t border-slate-700 p-4 flex gap-2">

        <input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask me anything..."
          className="flex-1 bg-slate-800 text-white rounded-lg px-3 py-2 outline-none"
        />

        <button
          onClick={sendMessage}
          className="bg-blue-600 px-4 rounded-lg text-white"
        >
          Send
        </button>

      </div>

    </div>
  );
};

export default ChatWindow;