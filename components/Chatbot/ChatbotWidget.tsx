"use client";

import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Sparkles, Bot, User, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
  timestamp: string;
}

export const ChatbotWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome-1",
      sender: "bot",
      text: "hey! what's good? 👋 welcome to XYNORA. what are we building today?",
      timestamp: "Just now",
    },
  ]);
  const [inputVal, setInputVal] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputVal.trim();
    if (!text || loading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputVal("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });

      const data = await res.json();
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: data.reply || "got you! anything else on your mind? ⚡",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-err-${Date.now()}`,
          sender: "bot",
          text: "ngl didn't catch that one 🤔 shoot an email to hello@xynora.com if you want direct humans in the loop!",
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const quickChips = [
    "What do you guys build? ⚡",
    "Tell me about 'Earn with Us' 🚀",
    "How does your process work? 🎯",
    "Let's start a project 🔥",
  ];

  return (
    <>
      {/* Floating Launcher Button */}
      <div className="fixed bottom-6 right-6 z-[99999]">
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close Assistant Chat" : "Open AI Assistant Chat"}
          className="relative w-14 h-14 rounded-full bg-gradient-to-tr from-crimson-600 to-sand-600 text-pearl-100 shadow-crimson hover:shadow-crimson-lg flex items-center justify-center cursor-pointer transition-all duration-300 hover:scale-110 active:scale-95 group border border-sand-500/30"
        >
          {/* Notification Ping Badge when Closed */}
          {!isOpen && (
            <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sand-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-crimson-500 border-2 border-obsidian-950"></span>
            </span>
          )}

          {isOpen ? (
            <X className="w-6 h-6 text-pearl-100" />
          ) : (
            <MessageSquare className="w-6 h-6 text-pearl-100 group-hover:scale-110 transition-transform" />
          )}
        </button>
      </div>

      {/* Floating Chat Modal Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed bottom-24 right-4 sm:right-6 z-[99999] w-[calc(100vw-2rem)] sm:w-[390px] h-[520px] max-h-[80vh] rounded-3xl bg-[#161616] border border-sand-500/20 shadow-2xl flex flex-col overflow-hidden text-pearl-100 backdrop-blur-2xl"
          >
            {/* Header */}
            <div className="p-4 bg-white/[0.04] border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full overflow-hidden p-0.5 border border-sand-500/40 shadow-crimson bg-obsidian-950 flex items-center justify-center shrink-0">
                  <img
                    src="/xynora-mark.png"
                    alt="XYNORA"
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-sm font-bold text-pearl-100">XYNORA Assistant</h3>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  </div>
                  <p className="text-[11px] text-sand-400">AI Growth Advisor</p>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                aria-label="Close Chat Window"
                className="text-pearl-300 hover:text-white p-1.5 rounded-xl hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Message Thread */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3.5 text-xs leading-relaxed">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-end gap-2 ${
                    msg.sender === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  {msg.sender === "bot" && (
                    <div className="w-6 h-6 rounded-full bg-crimson-600/30 border border-crimson-500/40 text-sand-300 flex items-center justify-center shrink-0">
                      <Bot className="w-3.5 h-3.5" />
                    </div>
                  )}

                  <div
                    className={`max-w-[82%] p-3.5 rounded-2xl ${
                      msg.sender === "user"
                        ? "bg-crimson-600 text-pearl-100 rounded-br-none shadow-md"
                        : "bg-white/[0.06] border border-white/10 text-pearl-200 rounded-bl-none"
                    }`}
                  >
                    <p>{msg.text}</p>
                    <span
                      className={`block text-[9px] mt-1 ${
                        msg.sender === "user" ? "text-sand-300 text-right" : "text-pearl-300/60 text-left"
                      }`}
                    >
                      {msg.timestamp}
                    </span>
                  </div>

                  {msg.sender === "user" && (
                    <div className="w-6 h-6 rounded-full bg-sand-500/20 text-sand-300 flex items-center justify-center shrink-0">
                      <User className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>
              ))}

              {loading && (
                <div className="flex items-center gap-2 text-sand-300 text-xs py-2">
                  <Bot className="w-4 h-4 text-crimson-400 animate-pulse" />
                  <span className="italic flex items-center gap-1">
                    Thinking <Loader2 className="w-3 h-3 animate-spin" />
                  </span>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Action Chips */}
            <div className="px-3 py-2 border-t border-white/10 flex gap-1.5 overflow-x-auto no-scrollbar bg-white/[0.02]">
              {quickChips.map((chip, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(chip)}
                  className="whitespace-nowrap text-[10px] font-medium px-2.5 py-1 rounded-full bg-sand-500/10 hover:bg-sand-500/20 text-sand-300 border border-sand-500/20 hover:border-sand-500/40 transition-colors cursor-pointer"
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="p-3 bg-white/[0.03] border-t border-white/10 flex items-center gap-2"
            >
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="Ask about our services, process..."
                className="flex-1 px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/10 text-xs text-pearl-100 placeholder-pearl-300/40 focus:outline-none focus:border-sand-500"
              />
              <button
                type="submit"
                disabled={loading || !inputVal.trim()}
                aria-label="Send Message"
                className="p-2.5 rounded-xl bg-crimson-600 hover:bg-crimson-500 text-pearl-100 disabled:opacity-40 transition-all cursor-pointer shadow-crimson"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
