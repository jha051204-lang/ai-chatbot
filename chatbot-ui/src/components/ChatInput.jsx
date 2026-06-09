import { useState } from "react";

export default function ChatInput({ onSend }) {
  const [message, setMessage] = useState("");

  const handleSend = () => {
    if (!message.trim()) return;

    onSend(message);
    setMessage("");
  };

  return (
    <div className="flex p-4 border-t bg-white">
      <input
        value={message}
        onChange={(e) =>
          setMessage(e.target.value)
        }
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            handleSend();
          }
        }}
        className="
          flex-1
          border
          rounded-lg
          p-3
        "
        placeholder="Type message..."
      />

      <button
        onClick={handleSend}
        className="
          ml-3
          bg-blue-600
          text-white
          px-6
          rounded-lg
        "
      >
        Send
      </button>
    </div>
  );
}