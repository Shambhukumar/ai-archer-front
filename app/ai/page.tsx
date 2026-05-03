"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import axios from "axios";
import ReactMarkdown from "react-markdown";

type Message = {
  id: string;
  role: "user" | "ai";
  text: string;
  timestamp: string;
};

export default function AIPage() {
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  
  // NEW: State to track which message is currently being spoken
  const [playingMessageId, setPlayingMessageId] = useState<string | null>(null);
  
  const [chatHistory, setChatHistory] = useState<Message[]>([]);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Load chat from localStorage
  useEffect(() => {
    setIsMounted(true);
    const savedChat = localStorage.getItem("archerChatHistory");
    
    if (savedChat) {
      setChatHistory(JSON.parse(savedChat));
    } else {
      setChatHistory([
        {
          id: "welcome-1",
          role: "ai",
          text: "Hello! I am Archer Intelligence. What would you like to know about today's news?",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        }
      ]);
    }
    
    // Cleanup: Stop audio if user leaves the page
    return () => {
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Save chat to localStorage
  useEffect(() => {
    if (isMounted) {
      localStorage.setItem("archerChatHistory", JSON.stringify(chatHistory));
    }
  }, [chatHistory, isMounted]);

  // Auto-scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory]);

  // --- NEW: Text-to-Speech Function ---
  const handleSpeak = (text: string, messageId: string) => {
    if (typeof window === "undefined" || !window.speechSynthesis) {
      alert("Your browser does not support text-to-speech.");
      return;
    }

    // If clicking the speaker on the message that's currently playing, stop it.
    if (playingMessageId === messageId) {
      window.speechSynthesis.cancel();
      setPlayingMessageId(null);
      return;
    }

    // Cancel any ongoing speech before starting a new one
    window.speechSynthesis.cancel();

    // Strip out Markdown formatting (like **, #, [Link](url)) so the AI doesn't read the punctuation aloud
    const cleanText = text.replace(/([*#_`])/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

    const utterance = new SpeechSynthesisUtterance(cleanText);
    
    // Optional: You can change the voice, pitch, and rate here
    utterance.rate = 1.05; // Slightly faster than default
    utterance.pitch = 1;

    // Reset state when audio finishes naturally
    utterance.onend = () => {
      setPlayingMessageId(null);
    };

    setPlayingMessageId(messageId);
    window.speechSynthesis.speak(utterance);
  };
  // ------------------------------------

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    // Stop audio when a new message is sent
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    setPlayingMessageId(null);

    const newUserMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      text: inputValue.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setChatHistory((prev) => [...prev, newUserMessage]);
    setInputValue("");
    setIsLoading(true);

    try {
      const response = await axios.post('/api/ai/ask', { 
        question: newUserMessage.text 
      });
      
      const aiText = response.data.answer || "Sorry, I couldn't process that response.";

      const newAiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "ai",
        text: aiText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      
      setChatHistory((prev) => [...prev, newAiMessage]);
    } catch (error) {
      console.error("Failed to get AI response:", error);
      setChatHistory((prev) => [...prev, {
        id: (Date.now() + 1).toString(),
        role: "ai",
        text: "Error: Could not connect to the intelligence server.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault(); 
      handleSendMessage();
    }
  };

  // Prevent hydration errors
  if (!isMounted) return null;

  return (
    <div className="bg-surface min-h-screen text-on-surface">
      <main className="pt-5 min-h-screen flex flex-col md:flex-row px-4 md:px-10 gap-8 max-w-[1600px] mx-auto pb-2">
        <section className="flex-grow flex flex-col gap-4 w-full md:w-2/3 h-[95vh]">
          {/* Breadcrumb Header */}
          <div className="flex items-center justify-between shrink-0">
            <Link href="/" className="flex items-center gap-2 group text-on-surface-variant hover:text-on-surface transition-all">
              <span className="material-symbols-outlined text-xl group-hover:-translate-x-1 transition-transform">arrow_back</span>
              <span className="font-body text-xs uppercase tracking-widest">Back to Feed</span>
            </Link>
            <div className="flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-full">
              <span className="material-symbols-outlined text-primary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>smart_toy</span>
              <span className="font-body text-[10px] uppercase tracking-widest text-primary font-bold">Archer AI Active</span>
            </div>
          </div>

          {/* Chat Card */}
          <div className="flex-grow flex flex-col glass-card rounded-xl shadow-[0_0_40px_rgba(0,27,61,0.06)] overflow-hidden border border-outline-variant/15 bg-surface-container-low/50 backdrop-blur-md relative">
            <div className="flex-grow overflow-y-auto p-4 md:p-8 space-y-8 custom-scrollbar relative z-10">
              {chatHistory.map((message) => (
                <div key={message.id}>
                  {message.role === "user" ? (
                    <div className="flex justify-end">
                      <div className="max-w-[85%] md:max-w-[70%] space-y-2">
                        <div className="bg-surface-container-highest border border-outline-variant/10 p-5 rounded-2xl rounded-tr-none text-on-surface font-body leading-relaxed text-base shadow-sm whitespace-pre-wrap">
                          {message.text}
                        </div>
                        <p className="text-[10px] text-right uppercase tracking-widest text-on-surface-variant">
                          {message.timestamp} • You
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex justify-start gap-3 md:gap-4">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary-dim flex items-center justify-center shrink-0 shadow-md">
                        <span className="material-symbols-outlined text-on-primary-fixed" style={{ fontVariationSettings: "'FILL' 1" }}>smart_toy</span>
                      </div>
                      <div className="max-w-[85%] md:max-w-[75%] space-y-2">
                        <div className="bg-blue-500/10 border border-blue-400/20 p-5 rounded-2xl rounded-tl-none text-on-surface font-body text-base shadow-sm">
                          <ReactMarkdown
                            components={{
                              p: ({ children }) => <p className="mb-4 last:mb-0 leading-relaxed text-on-surface/90">{children}</p>,
                              strong: ({ children }) => <strong className="font-semibold text-blue-500">{children}</strong>,
                              ul: ({ children }) => <ul className="list-disc pl-5 mb-4 space-y-2 text-on-surface/90">{children}</ul>,
                              li: ({ children }) => <li>{children}</li>,
                            }}
                          >
                            {message.text}
                          </ReactMarkdown>
                        </div>
                        
                        {/* NEW: Timestamp & Speaker Button container */}
                        <div className="flex items-center gap-3 pl-1">
                          <p className="text-[10px] uppercase tracking-widest text-on-surface-variant">
                            {message.timestamp} • Archer AI Curator
                          </p>
                          
                          <button 
                            onClick={() => handleSpeak(message.text, message.id)}
                            className={`flex items-center gap-1 text-[10px] uppercase tracking-widest px-2 py-1 rounded transition-colors ${
                              playingMessageId === message.id 
                                ? "bg-blue-500/20 text-blue-400" 
                                : "text-on-surface-variant hover:text-blue-400 hover:bg-surface-container-highest"
                            }`}
                          >
                            <span className="material-symbols-outlined text-[14px]">
                              {playingMessageId === message.id ? "stop_circle" : "volume_up"}
                            </span>
                            {playingMessageId === message.id ? "Stop" : "Listen"}
                          </button>
                        </div>

                      </div>
                    </div>
                  )}
                </div>
              ))}

              {/* Loading State */}
              {isLoading && (
                <div className="flex justify-start gap-3 md:gap-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary-dim flex items-center justify-center shrink-0 opacity-70">
                    <span className="material-symbols-outlined text-on-primary-fixed animate-spin" style={{ fontVariationSettings: "'FILL' 1" }}>sync</span>
                  </div>
                  <div className="max-w-[85%] space-y-2">
                    <div className="bg-blue-500/10 border border-blue-400/20 p-5 rounded-2xl rounded-tl-none">
                      <span className="text-sm text-blue-400 animate-pulse font-medium">Synthesizing intelligence...</span>
                    </div>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} className="h-4" />
            </div>

            {/* Input Area */}
            <div className="p-4 md:p-6 bg-surface-container-highest/40 border-t border-outline-variant/10 relative z-10 shrink-0">
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  disabled={isLoading}
                  className="w-full bg-surface-container-lowest border border-outline-variant/15 focus:border-primary/50 focus:ring-2 focus:ring-primary/20 rounded-full py-4 px-6 text-on-surface font-body transition-all outline-none disabled:opacity-50"
                  placeholder={isLoading ? "Please wait..." : "Ask Archer anything..."}
                />
                <div className="absolute right-2 flex gap-1">
                <button 
                  disabled={isLoading || !inputValue.trim()}
                  onClick={handleSendMessage}
                  // Replaced 'from-primary to-primary-container' with the static indigo-to-purple gradient
                  // Replaced 'text-on-primary' with 'text-white'
                  // Replaced 'shadow-primary/20' with 'shadow-indigo-500/25'
                  className="w-10 h-10 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/25 hover:brightness-110 transition-all disabled:opacity-30 disabled:hover:brightness-100 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-sm">send</span>
                </button>

                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}