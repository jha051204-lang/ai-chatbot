import { useState } from "react";
import axios from "axios";

import Sidebar from "./components/Sidebar";
import MessageBubble from "./components/MessageBubble";
import ChatInput from "./components/ChatInput";

export default function App() {
  const [chats, setChats] = useState([
    {
      id: 1,
      name: "Chat 1",
      messages: [],
    },
  ]);

  const [currentChat, setCurrentChat] =
    useState(1);

  const createChat = () => {
    const newId = chats.length + 1;

    const newChat = {
      id: newId,
      name: `Chat ${newId}`,
      messages: [],
    };

    setChats([...chats, newChat]);
    setCurrentChat(newId);
  };

  const deleteChat = async (id) => {
    try {
      await axios.delete(`http://127.0.0.1:8000/session/chat-${id}`);
    } catch (error) {
      console.error("Failed to delete session from backend:", error);
    }

    const filteredChats = chats.filter((chat) => chat.id !== id);
    setChats(filteredChats);

    if (currentChat === id && filteredChats.length > 0) {
      setCurrentChat(filteredChats[0].id);
    } else if (filteredChats.length === 0) {
      // Optional: create a default chat if all are deleted
      createChat();
    }
  };

  const sendMessage = async (text) => {
    const updatedChats = chats.map(
      (chat) => {
        if (chat.id !== currentChat)
          return chat;

        return {
          ...chat,
          messages: [
            ...chat.messages,
            {
              role: "user",
              content: text,
            },
          ],
        };
      }
    );

    setChats(updatedChats);

    try {
      const response =
        await axios.post(
          "http://127.0.0.1:8000/chat",
          {
            session_id:
              `chat-${currentChat}`,
            message: text,
            system_prompt:
              "You are a helpful assistant.",
          }
        );

      setChats((prev) =>
        prev.map((chat) => {
          if (
            chat.id !== currentChat
          )
            return chat;

          return {
            ...chat,
            messages: [
              ...chat.messages,
              {
                role: "assistant",
                content:
                  response.data.reply,
              },
            ],
          };
        })
      );
    } catch {
      setChats((prev) =>
        prev.map((chat) => {
          if (
            chat.id !== currentChat
          )
            return chat;

          return {
            ...chat,
            messages: [
              ...chat.messages,
              {
                role: "assistant",
                content:
                  "OpenAI quota unavailable.",
              },
            ],
          };
        })
      );
    }
  };

  const activeChat = chats.find(
    (chat) =>
      chat.id === currentChat
  );

  return (
    <div className="flex h-screen">
      <Sidebar
        chats={chats}
        currentChat={currentChat}
        createChat={createChat}
        selectChat={setCurrentChat}
        deleteChat={deleteChat}
      />

      <div className="flex-1 flex flex-col bg-gray-100">
        <div className="flex-1 overflow-y-auto p-6">
          {activeChat.messages.length ===
          0 ? (
            <div className="h-full flex items-center justify-center">
              <div className="text-center">
                <h1 className="text-4xl font-bold">
                  AI Chatbot
                </h1>

                <p className="text-gray-500 mt-4">
                  Start a conversation
                </p>
              </div>
            </div>
          ) : (
            activeChat.messages.map(
              (msg, index) => (
                <MessageBubble
                  key={index}
                  role={msg.role}
                  content={
                    msg.content
                  }
                />
              )
            )
          )}
        </div>

        <ChatInput
          onSend={sendMessage}
        />
      </div>
    </div>
  );
}