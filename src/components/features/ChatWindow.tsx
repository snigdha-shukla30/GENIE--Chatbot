import { useState, useEffect, useRef } from "react";
import AgentDropdown from "@/components/features/AgentDropdown";

type AgentType = "Writer" | "Planner" | "Coder";
type Message = {
  role: "user" | "ai";
  text: string;
  createdAt: Date;
};

type ChatWindowProps = {
  chatId: number | null;
  selectedAgent: AgentType;
  setSelectedAgent: React.Dispatch<React.SetStateAction<AgentType>>;
  agents: readonly AgentType[];
  chatHistories: Record<number, Message[]>;
  setChatHistories: React.Dispatch<React.SetStateAction<Record<number, Message[]>>>;
  chats: { id: number; name: string; last: string; time: string }[];
};

const fakeAgentGreetings: Record<AgentType, string> = {
  Writer: "Hi! I'm your writing assistant. How can I help you write today?",
  Planner: "Hello! Let's plan something amazing together.",
  Coder: "Hey! Need help with code? Ask me anything.",
};

const fakeAgentResponses: Record<AgentType, string[]> = {
  Writer: [
    "Here's a writing tip: Show, don't tell.",
    "Want help with grammar or ideas?",
    "Let's brainstorm your next paragraph!",
  ],
  Planner: [
    "Let's break your task into steps.",
    "Here's a productivity tip: Prioritize your top 3 tasks.",
    "Need a daily or weekly plan?",
  ],
  Coder: [
    "Remember to keep your code DRY!",
    "Can I help debug something?",
    "Here's a coding tip: Write tests for your functions.",
  ],
};

function getRandomResponse(agent: AgentType) {
  const arr = fakeAgentResponses[agent] || ["This is a fake response."];
  return arr[Math.floor(Math.random() * arr.length)];
}

function formatDate(date: Date) {
  const today = new Date();
  if (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  ) {
    return "Today";
  }
  return date.toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function isSameDay(a: Date, b: Date) {
  return (
    a.getDate() === b.getDate() &&
    a.getMonth() === b.getMonth() &&
    a.getFullYear() === b.getFullYear()
  );
}

export default function ChatWindow({
  chatId,
  selectedAgent,
  setSelectedAgent,
  agents,
  chatHistories,
  setChatHistories,
  chats,
}: ChatWindowProps) {
  const [newChatMessages, setNewChatMessages] = useState<Message[]>([]);
  const [input, setInput] = useState<string>("");
  const [isTyping, setIsTyping] = useState(false);
  const [showEmoji, setShowEmoji] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (chatId === null) {
      setNewChatMessages([
        { role: "ai", text: fakeAgentGreetings[selectedAgent], createdAt: new Date() },
      ]);
    } else if (!(chatHistories[chatId] && chatHistories[chatId].length > 0)) {
      setChatHistories((prev) => ({
        ...prev,
        [chatId]: [],
      }));
    }
    setShowEmoji(false);
  }, [chatId, selectedAgent]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatId, chatHistories, newChatMessages]);

  function sendMessage() {
    if (!input.trim()) return;
    const msg: Message = { role: "user", text: input, createdAt: new Date() };
    setInput("");
    setShowEmoji(false);

    if (chatId === null) {
      setNewChatMessages((prev) => [...prev, msg]);
      setIsTyping(true);
      setTimeout(() => {
        const aiMsg: Message = {
          role: "ai",
          text: getRandomResponse(selectedAgent),
          createdAt: new Date(),
        };
        setNewChatMessages((prev) => [...prev, aiMsg]);
        setIsTyping(false);
      }, 1200);
    } else {
      const prevMsgs = chatHistories[chatId] ?? [];
      const newMsgList = [...prevMsgs, msg];
      setChatHistories((prev) => ({ ...prev, [chatId]: newMsgList }));
      setIsTyping(true);
      setTimeout(() => {
        const aiMsg: Message = {
          role: "ai",
          text: getRandomResponse(selectedAgent),
          createdAt: new Date(),
        };
        const updated = [...newMsgList, aiMsg];
        setChatHistories((prev) => ({ ...prev, [chatId]: updated }));
        setIsTyping(false);
      }, 1200);
    }
  }

  function clearChat() {
    const greeting: Message = {
      role: "ai",
      text: fakeAgentGreetings[selectedAgent],
      createdAt: new Date(),
    };
    if (chatId === null) {
      setNewChatMessages([greeting]);
    } else {
      setChatHistories((prev) => ({ ...prev, [chatId]: [greeting] }));
    }
  }

  function addEmoji(emoji: string) {
    setInput((prev) => prev + emoji);
    setShowEmoji(false);
  }

  const chatInfo = chatId !== null ? chats.find(c => c.id === chatId) : null;
  const chatHistory = chatId !== null ? chatHistories[chatId] : null;

  const displayMessages =
    chatId === null
      ? newChatMessages
      : (chatHistory && chatHistory.length > 0)
        ? chatHistory
        : (
          chatInfo
            ? [
                { role: "ai", text: fakeAgentGreetings[selectedAgent], createdAt: new Date() },
                { role: "user", text: chatInfo.last, createdAt: new Date() }
              ]
            : [
                { role: "ai", text: fakeAgentGreetings[selectedAgent], createdAt: new Date() }
              ]
        );

  let lastDate: Date | null = null;

  return (
    <div className="flex-1 flex flex-col min-h-0 h-full bg-[#e0f2fe] px-0 py-0" style={{ borderRadius: 0, boxShadow: "none", border: "none" }}>
      {/* Title Bar */}
      <div className="flex items-center justify-center mb-6 mt-2">
        <div className="w-full max-w-xl mx-auto rounded-2xl px-6 py-3 shadow-xl bg-blue-900/60 backdrop-blur-lg border border-blue-700/50 flex items-center justify-center gap-2">
          <h1 className="text-2xl md:text-3xl font-bold text-white tracking-widest uppercase font-sans drop-shadow-[0_2px_8px_rgba(80,180,255,0.15)]">
            Genie!
          </h1>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto mb-4 rounded-xl p-4 bg-[#dbeafe]">
        {displayMessages.length === 0 && (
          <div className="text-gray-400 text-center mt-8">Start a new conversation!</div>
        )}
        {displayMessages.map((msg, idx) => {
          const showDateSeparator = !lastDate || !isSameDay(msg.createdAt, lastDate);
          const dateElem = showDateSeparator ? (
            <div
              key={`date-${idx}`}
              className="my-4 text-center text-xs flex items-center justify-center gap-2"
            >
              <span className="px-3 py-1 bg-[#b0c4de] text-[#2563eb] rounded-full shadow">
                {formatDate(msg.createdAt)}
              </span>
            </div>
          ) : null;
          lastDate = msg.createdAt;

          return (
            <div key={idx}>
              {dateElem}
              <div className={`mb-2 flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <span
                  className={`inline-block px-4 py-2 rounded-2xl shadow-md max-w-[70%] break-words transition-all ${
                    msg.role === "user"
                      ? "bg-gradient-to-r from-[#2563eb] to-[#4f8cff] text-white"
                      : "bg-white text-[#23272F] border border-[#e3e9f4]"
                  }`}
                  title={msg.createdAt.toLocaleTimeString()}
                >
                  {msg.text}
                </span>
              </div>
            </div>
          );
        })}
        {isTyping && (
          <div className="mb-2 flex justify-start">
            <span className="inline-block px-4 py-2 rounded-2xl bg-[#e3e9f4] text-[#2563eb] flex items-center gap-1 animate-pulse shadow">
              <span className="animate-bounce">.</span>
              <span className="animate-bounce delay-150">.</span>
              <span className="animate-bounce delay-300">.</span>
            </span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area + AgentDropdown */}
      <div className="flex items-center mt-2 relative gap-2 px-4 pb-4">
        <AgentDropdown
          selectedAgent={selectedAgent}
          setSelectedAgent={setSelectedAgent}
          agents={agents}
        />
        <button
          type="button"
          className="mr-2 text-2xl"
          title="Add emoji"
          onClick={() => setShowEmoji((v) => !v)}
        >
          😊
        </button>
        {showEmoji && (
          <div className="absolute bottom-14 left-32 bg-white rounded-xl shadow-lg p-3 flex gap-2 z-10 border border-[#e3e9f4]">
            {["😊", "👍", "🎉", "🔥", "🤖"].map((e) => (
              <button key={e} onClick={() => addEmoji(e)} className="text-2xl">
                {e}
              </button>
            ))}
          </div>
        )}
        <input
          className="flex-1 p-2 border border-[#e3e9f4] rounded-full bg-[#f5f7fa] text-[#23272F] mr-2 focus:outline-none focus:ring-2 focus:ring-[#2563eb] shadow transition"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          onKeyDown={(e) => {
            if (e.key === "Enter") sendMessage();
          }}
        />
        <button
          className="px-4 py-2 bg-gradient-to-r from-[#2563eb] to-[#4f8cff] text-white rounded-full font-semibold hover:bg-[#2563eb] transition flex items-center gap-1 shadow"
          onClick={sendMessage}
        >
          <span>Send</span>
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </button>
        <button
          onClick={clearChat}
          className="ml-2 text-xs text-[#ef4444] border border-[#fca5a5] px-2 py-1 rounded-full hover:bg-[#fee2e2] transition"
        >
          Clear Chat
        </button>
      </div>
    </div>
  );
}

