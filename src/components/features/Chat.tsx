"use client";
import { useState } from "react";
import ChatWindow from "@/components/features/ChatWindow";
import Sidebar from "@/components/layout/Sidebar";

const chats = [
  { id: 0, name: "Amit Sharma", last: "It's sunny today.", time: "08:01" },
  { id: 1, name: "Priya Singh", last: "All good! Need any help?", time: "10:01" },
  { id: 2, name: "ChatGPT Bot", last: "Hi! Ask me anything.", time: "11:01" },
];

const agents = ["Writer", "Planner", "Coder"] as const;
type AgentType = typeof agents[number];

type Message = {
  role: "user" | "ai";
  text: string;
  createdAt: Date;
};

export default function ChatPage() {
  const [selectedChat, setSelectedChat] = useState<number | null>(null);
  const [deletedChats, setDeletedChats] = useState<number[]>([]);
  const [search, setSearch] = useState<string>("");
  const [selectedAgent, setSelectedAgent] = useState<AgentType>("Writer");
  const [chatHistories, setChatHistories] = useState<Record<number, Message[]>>({});

  function deleteChat(id: number) {
    setDeletedChats((prev) => [...prev, id]);
    if (selectedChat === id) setSelectedChat(null);
  }

  return (
    <div
      className="min-h-screen flex"
      style={{
        background: "#f6f8fa", // Yeh wahi color hai jo ChatWindow ka background hai
      }}
    >
      <Sidebar
        selectedChat={selectedChat}
        setSelectedChat={setSelectedChat}
        deletedChats={deletedChats}
        deleteChat={deleteChat}
        search={search}
        setSearch={setSearch}
        chats={chats}
      />
      <div className="flex-1 flex flex-col items-stretch">
        <div className="w-full h-full flex flex-col flex-1">
          <ChatWindow
            key={selectedChat ?? "new"}
            chatId={selectedChat}
            selectedAgent={selectedAgent}
            setSelectedAgent={setSelectedAgent}
            agents={agents}
            chatHistories={chatHistories}
            setChatHistories={setChatHistories}
            chats={chats}
          />
        </div>
      </div>
    </div>
  );
}
