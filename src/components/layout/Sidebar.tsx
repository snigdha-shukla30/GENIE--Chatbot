"use client";
import React from "react";

type SidebarProps = {
  selectedChat: number | null;
  setSelectedChat: (id: number | null) => void;
  deletedChats: number[];
  deleteChat: (id: number) => void;
  search: string;
  setSearch: (s: string) => void;
  chats: { id: number; name: string; last: string; time: string }[];
};

export default function Sidebar({
  selectedChat,
  setSelectedChat,
  deletedChats,
  deleteChat,
  search,
  setSearch,
  chats,
}: SidebarProps) {
  return (
    <aside className="w-[310px] bg-[#cad8ee] text-[#1e1e2e] backdrop-blur-md border-r border-[#b5c2dc] flex flex-col py-6 px-4 min-h-screen shadow-xl rounded-r-3xl">
      {/* App Logo */}
      <div className="flex items-center mb-8">
        <span className="text-2xl font-extrabold text-[#2563eb] tracking-wide">Genie!</span>
      </div>

      {/* Search Input */}
      <div className="relative mb-4">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#2563eb] opacity-70 pointer-events-none">
          <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="7" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </span>
        <input
          className="w-full pl-10 pr-4 py-2 rounded-full border border-[#c7d2fe] bg-white text-[#1e1e2e] shadow focus:outline-none focus:ring-2 focus:ring-[#2563eb] transition"
          placeholder="Search chats..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* New Chat Button */}
      <button
        className="mb-6 px-4 py-2 bg-[#2563eb] text-white rounded-full font-semibold shadow hover:bg-[#3b82f6] transition"
        onClick={() => setSelectedChat(null)}
      >
        + New Chat
      </button>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto">
        {chats
          .filter(c => !deletedChats.includes(c.id))
          .filter(c => c.name.toLowerCase().includes(search.toLowerCase()))
          .map(c => (
            <div
              key={c.id}
              className={`flex items-center p-3 mb-2 rounded-xl cursor-pointer transition ${
                selectedChat === c.id
                  ? "bg-gradient-to-r from-[#dce6f5] to-[#eef3fa] border-l-4 border-[#2563eb]"
                  : "hover:bg-[#e6effa]"
              }`}
              onClick={() => setSelectedChat(c.id)}
            >
              {/* Avatar with initials */}
              <div className="w-10 h-10 rounded-full bg-[#2563eb] text-white flex items-center justify-center font-bold mr-3 shadow">
                {c.name.split(" ").map(n => n[0]).join("")}
              </div>

              {/* Chat Info */}
              <div className="flex-1">
                <div className="font-semibold text-[#1e1e2e]">{c.name}</div>
                <div className="text-xs text-[#475569] truncate">{c.last}</div>
              </div>

              {/* Time & Delete */}
              <div className="flex flex-col items-end ml-2">
                <span className="text-xs text-[#2563eb]">{c.time}</span>
                <button
                  className="text-xs text-[#ef4444] hover:underline mt-1"
                  onClick={e => {
                    e.stopPropagation();
                    deleteChat(c.id);
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
      </div>
    </aside>
  );
}


