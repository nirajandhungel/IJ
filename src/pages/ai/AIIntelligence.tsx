import React, { useState, useRef, useEffect } from "react";
import { Sparkles, Send, Paperclip, Plus, MessageSquare, MoreHorizontal, User, AlignLeft, RefreshCw } from "lucide-react";
import { AI_CHAT_RESPONSES } from "../../data/mockData";
import { cn, sleep } from "../../lib/utils";
import { useAppStore } from "../../store/useAppStore";

type AIMsg = { id: string; role: "user" | "ai"; text: string; attachment?: string };
type ChatSession = { id: string; title: string; messages: AIMsg[]; date: string };

const INITIAL_CHATS: ChatSession[] = [
  {
    id: "c1",
    title: "June 2025 Performance Review",
    date: "Today",
    messages: [
      { id: "m1", role: "ai", text: "Good morning. I'm ready to analyze the June 2025 data for the Shrestha Group. How can I help you today?" }
    ]
  },
  {
    id: "c2",
    title: "Nepal Logistics Margin Analysis",
    date: "Yesterday",
    messages: [
      { id: "m1", role: "user", text: "Why is Nepal Logistics underperforming?" },
      { id: "m2", role: "ai", text: "Nepal Logistics is currently the weakest performer. While revenue (NPR 27.5L) is decent, the profit margin has compressed to just 12.7%. Fuel cost increases of 22% MoM are the main culprit. I'd recommend an urgent review of route efficiency and renegotiating vendor contracts before Q3." }
    ]
  },
  {
    id: "c3",
    title: "Kathmandu Realty Forecast",
    date: "Previous 7 Days",
    messages: [
      { id: "m1", role: "user", text: "Tell me about Kathmandu Realty." },
      { id: "m2", role: "ai", text: "**Kathmandu Realty** is the top performer this month. Revenue stands at NPR 61L — exceeding the NPR 60L target by 1.7%. Profit margin is 70.5%, the highest in the group by a wide margin." }
    ]
  }
];

export default function AIIntelligence() {
  const [chats, setChats] = useState<ChatSession[]>(INITIAL_CHATS);
  const [activeChatId, setActiveChatId] = useState<string>("c1");
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const endRef = useRef<HTMLDivElement>(null);
  
  const currentRole = useAppStore(s => s.currentRole);

  const activeChat = chats.find(c => c.id === activeChatId) || chats[0];

  useEffect(() => { 
    endRef.current?.scrollIntoView({ behavior: "smooth" }); 
  }, [activeChat.messages, typing]);

  const createNewChat = () => {
    const newChat: ChatSession = {
      id: `c${Date.now()}`,
      title: "New Conversation",
      date: "Today",
      messages: [{ id: `m${Date.now()}`, role: "ai", text: "Hello! How can I assist you with your business data today?" }]
    };
    setChats([newChat, ...chats]);
    setActiveChatId(newChat.id);
  };

  const send = async () => {
    if (!input.trim()) return;
    
    const userText = input;
    setInput("");
    
    const newUserMsg: AIMsg = { id: `m${Date.now()}`, role: "user", text: userText };
    
    setChats(prev => prev.map(c => {
      if (c.id === activeChatId) {
        return { 
          ...c, 
          messages: [...c.messages, newUserMsg],
          title: c.messages.length === 1 ? userText.slice(0, 30) + "..." : c.title 
        };
      }
      return c;
    }));

    setTyping(true);
    await sleep(800 + Math.random() * 700);
    
    const key = Object.keys(AI_CHAT_RESPONSES).find((k) => userText.toLowerCase().includes(k));
    const replyText = AI_CHAT_RESPONSES[key ?? "default"];
    
    const newAiMsg: AIMsg = { id: `m${Date.now()+1}`, role: "ai", text: replyText };
    
    setTyping(false);
    setChats(prev => prev.map(c => c.id === activeChatId ? { ...c, messages: [...c.messages, newAiMsg] } : c));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  return (
    <div className="flex flex-1 w-full bg-[#212121] overflow-hidden animate-fade-in relative text-[#ececec]">
      {/* Chat History Sidebar */}
      <div className={cn(
        "flex-shrink-0 bg-[#171717] transition-all duration-300 flex flex-col",
        sidebarOpen ? "w-64" : "w-0 overflow-hidden"
      )}>
        <div className="p-3">
          <button 
            onClick={createNewChat}
            className="flex items-center gap-2 w-full px-3 py-2 bg-transparent hover:bg-[#2f2f2f] transition-colors text-sm font-medium text-[#ececec] rounded-lg"
          >
            <Plus size={16} className="text-[#ececec]" />
            New Chat
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto px-3 py-2 space-y-6">
          {["Today", "Yesterday", "Previous 7 Days"].map(group => {
            const groupChats = chats.filter(c => c.date === group);
            if (groupChats.length === 0) return null;
            return (
              <div key={group}>
                <div className="text-xs font-semibold text-[#8e8e8e] mb-2 px-2 tracking-wide">{group}</div>
                <div className="space-y-1">
                  {groupChats.map(c => (
                    <button
                      key={c.id}
                      onClick={() => setActiveChatId(c.id)}
                      className={cn(
                        "w-full flex items-center justify-between px-2 py-2 text-sm rounded-lg transition-colors group text-left",
                        activeChatId === c.id ? "bg-[#2f2f2f] text-[#ececec]" : "text-[#ececec] hover:bg-[#2f2f2f]"
                      )}
                    >
                      <div className="flex items-center gap-2 overflow-hidden">
                        <MessageSquare size={14} className="flex-shrink-0 text-[#ececec]" />
                        <span className="truncate">{c.title}</span>
                      </div>
                      {activeChatId === c.id && (
                        <MoreHorizontal size={14} className="text-[#ececec] hover:text-white" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-[#212121] relative">
        {/* Header */}
        <header className="h-14 flex items-center px-4 flex-shrink-0">
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-[#2f2f2f] text-[#ececec] mr-3"
          >
            <AlignLeft size={18} />
          </button>
          <div className="font-semibold text-[#ececec] text-sm flex items-center gap-2">
            LingoGPT <span className="text-[#8e8e8e]">3.5</span>
          </div>
        </header>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-6 scroll-smooth">
          <div className="max-w-3xl mx-auto space-y-6">
            {activeChat.messages.map((m) => (
              <div key={m.id} className={cn("flex w-full", m.role === "user" ? "justify-end" : "justify-start")}>
                {m.role === "ai" ? (
                  <div className="flex gap-4 max-w-[85%]">
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-8 h-8 rounded-full bg-[#10a37f] flex items-center justify-center">
                        <Sparkles size={16} className="text-white" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0 pt-1">
                      <div className="font-semibold text-sm text-[#ececec] mb-1">LingoGPT</div>
                      <div className="prose prose-sm prose-invert max-w-none text-[#ececec] leading-relaxed">
                        {m.text.split("**").map((chunk, j) =>
                          j % 2 === 1 ? <strong key={j} className="text-white font-bold">{chunk}</strong> : <span key={j}>{chunk}</span>
                        )}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="bg-[#2f2f2f] text-[#ececec] px-5 py-3 rounded-2xl max-w-[70%] text-[15px] leading-relaxed">
                    {m.text}
                  </div>
                )}
              </div>
            ))}
            
            {typing && (
              <div className="flex gap-4 max-w-[85%]">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-8 h-8 rounded-full bg-[#10a37f] flex items-center justify-center">
                    <Sparkles size={16} className="text-white" />
                  </div>
                </div>
                <div className="flex-1 min-w-0 pt-1">
                  <div className="font-semibold text-sm text-[#ececec] mb-2">LingoGPT</div>
                  <div className="flex gap-1.5 mt-2">
                    <div className="w-2 h-2 bg-[#ececec] rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <div className="w-2 h-2 bg-[#ececec] rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <div className="w-2 h-2 bg-[#ececec] rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={endRef} className="h-4" />
          </div>
        </div>

        {/* Input Area */}
        <div className="px-4 pb-6 pt-2 bg-gradient-to-t from-[#212121] via-[#212121] to-transparent">
          <div className="max-w-3xl mx-auto">
            <div className="relative flex items-end gap-2 bg-[#2f2f2f] rounded-[24px] p-2 shadow-sm focus-within:ring-2 focus-within:ring-white/20 transition-all">
              <button className="p-2 text-[#ececec] hover:text-white rounded-full hover:bg-white/10 transition-colors">
                <Paperclip size={20} />
              </button>
              
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Message LingoGPT..."
                className="flex-1 max-h-48 min-h-[44px] py-3 bg-transparent resize-none outline-none text-[#ececec] text-[15px] placeholder:text-[#8e8e8e] leading-relaxed"
                rows={1}
                style={{ height: input.split('\n').length > 1 ? `${Math.min(input.split('\n').length * 24 + 20, 200)}px` : '44px' }}
              />
              
              <button
                onClick={send}
                disabled={!input.trim() || typing}
                className={cn(
                  "p-2.5 rounded-full transition-all flex-shrink-0 mb-0.5",
                  input.trim() && !typing 
                    ? "bg-white text-black shadow-md" 
                    : "bg-[#676767] text-[#212121] cursor-not-allowed"
                )}
              >
                <Send size={16} className={input.trim() && !typing ? "" : ""} />
              </button>
            </div>
            <div className="text-center mt-3 text-xs text-[#8e8e8e]">
              LingoGPT can make mistakes. Check important info.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
