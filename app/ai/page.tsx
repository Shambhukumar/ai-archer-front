"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import axios from "axios";
import ReactMarkdown from "react-markdown";

type Message = {
  id: string;
  role: "user" | "ai";
  text: string;
  timestamp: string;
};

const sourceCards = [
  {
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDccINX49Suo-fMn8jlVLFSFdYuDR7Vc4XIT5xjo2OBDvJgvIBR5i50x1JTm1EWFGTkhHYQQ8ClQ8oGw1qswA8KJg37xMAVoTYTA4Klk8Dx4_weRmdQS5lA110RsT0aGKQSL5uuujMOo520vEmxp7PDyuHxJezFaf1_wYa-eSSXtlhww2rdAJL8XHCWVl7clYeiQKNiI7C7UsxaGIFsbQNTBIwCA7t4qjOo_4KZxEyqbkm2iEJL_5wQJRMW9t3FWWfpWg83GQAm0KwA", // Note: Replace with actual images
    categoryColor: "text-primary",
    category: "Finance",
    time: "15m ago",
    title: "The 2024 Silicon Accord: Implications for Global Foundries",
    snippet: "A deep dive into how manufacturers are pivoting towards terrestrial resilience...",
  },
  {
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuADVLSzFiGw0iriCDzyzuS4jKhI2k0oJaBIapaghfoNMNG_8NTY1WCI9onesyz1oLOMFNKntD2kOSA7-h2F9AJKEfwjrOZgw1GpUe66_y2j4qO6vDcsT13QNyxPHDuu4x31QKFd6EorhHzg-gGRWGRQ_bv1IJs2HlTEm4miwwCy45jQZaBg0E-wrQVxTxxk4sxHu3CNEKEw39k4ZxehYLXbgZT7lyOJkoauAZubT-WIfomuwlQxllbwcUNaOj_0nZhMtAcgHCx8NVfO",
    categoryColor: "text-tertiary",
    category: "Tech",
    time: "2h ago",
    title: "Decoupling the Web: The Rise of Sovereign Networks",
    snippet: "Exploring the fragmented landscape of the internet in 2025 and beyond...",
  },
  {
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCCVKWT4rWVa4kUGcHau4EAP7XPuKXpkWLNRbXJoI1t-1lKG67HWCS28gHXW1yjzb9N9hN3ygWbdXnSMn24ZUdeusf0GUjkfa55nUehewYOyYWsstCbgO3AehudRl1Jy4_ldaP0B2XyT4fpbxOLEDDe5DFAcCMQ8K9wEBo7wg3pgvNu73-zMVkpIP03awc2J4emmyl7oOkbtPooD-BIyHM7t6OsSajPjRbVXPAYinVBZ5zA5Rj7Yjo-wSNOSM4Km-DtlGQygMUE95tM",
    categoryColor: "text-secondary",
    category: "World",
    time: "4h ago",
    title: "East Asia's New Economic Corridor: A Strategy Paper",
    snippet: "Recent data points from the Global Journal regarding 'Digital Silk' trade routes...",
  },
];

export default function AIPage() {
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  
  const [chatHistory, setChatHistory] = useState<Message[]>([]);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // 1. Load chat from localStorage (Shares memory with the Sidebar!)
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
  }, []);

  // 2. Save chat to localStorage
  useEffect(() => {
    if (isMounted) {
      localStorage.setItem("archerChatHistory", JSON.stringify(chatHistory));
    }
  }, [chatHistory, isMounted]);

  // 3. Auto-scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory]);

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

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

  const clearChat = () => {
    if (window.confirm("Are you sure you want to clear the chat memory?")) {
      const resetMessage = [{
        id: Date.now().toString(),
        role: "ai",
        text: "Memory cleared. How can I assist you?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }];
      setChatHistory(resetMessage as Message[]);
      localStorage.setItem("archerChatHistory", JSON.stringify(resetMessage));
    }
  };

  // Prevent hydration errors
  if (!isMounted) return null;

  return (
    <div className="bg-surface min-h-screen text-on-surface">
      <Header />

      <main className="pt-24 min-h-screen flex flex-col md:flex-row px-4 md:px-10 gap-8 max-w-[1600px] mx-auto pb-8">
        
        {/* Left: Conversation Area */}
        <section className="flex-grow flex flex-col gap-6 w-full md:w-2/3 h-[calc(100vh-8rem)]">
          {/* Breadcrumb */}
          <div className="flex items-center justify-between shrink-0">
            <Link
              href="/"
              className="flex items-center gap-2 group text-on-surface-variant hover:text-on-surface transition-all"
            >
              <span className="material-symbols-outlined text-xl group-hover:-translate-x-1 transition-transform">
                arrow_back
              </span>
              <span className="font-body text-xs uppercase tracking-widest">
                Back to Feed
              </span>
            </Link>
            <div className="flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-full">
              <span
                className="material-symbols-outlined text-primary text-sm"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                smart_toy
              </span>
              <span className="font-body text-[10px] uppercase tracking-widest text-primary font-bold">
                Archer AI Active
              </span>
            </div>
          </div>

          {/* Chat Card */}
          <div className="flex-grow flex flex-col glass-card rounded-xl shadow-[0_0_40px_rgba(0,27,61,0.06)] overflow-hidden border border-outline-variant/15 bg-surface-container-low/50 backdrop-blur-md relative">
            
            {/* Scroll Area */}
            <div className="flex-grow overflow-y-auto p-4 md:p-8 space-y-8 custom-scrollbar relative z-10">
              
              {chatHistory.map((message) => (
                <div key={message.id}>
                  {message.role === "user" ? (
                    // USER MESSAGE
                    <div className="flex justify-end">
                      <div className="max-w-[85%] md:max-w-[70%] space-y-2">
                        <div className="bg-surface-container-highest border border-outline-variant/10 p-5 rounded-2xl rounded-tr-none text-on-surface font-body leading-relaxed text-sm shadow-sm whitespace-pre-wrap">
                          {message.text}
                        </div>
                        <p className="text-[10px] text-right uppercase tracking-widest text-on-surface-variant">
                          {message.timestamp} • You
                        </p>
                      </div>
                    </div>
                  ) : (
                    // AI MESSAGE
                    <div className="flex justify-start gap-3 md:gap-4">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary-dim flex items-center justify-center shrink-0 shadow-md">
                        <span className="material-symbols-outlined text-on-primary-fixed" style={{ fontVariationSettings: "'FILL' 1" }}>
                          smart_toy
                        </span>
                      </div>
                      <div className="max-w-[85%] md:max-w-[75%] space-y-2">
                        <div className="bg-blue-500/10 border border-blue-400/20 p-5 rounded-2xl rounded-tl-none text-on-surface font-body text-sm shadow-sm">
                          {/* Markdown Renderer customized for full page */}
                          <ReactMarkdown
                            components={{
                              p: ({ children }) => <p className="mb-4 last:mb-0 leading-relaxed text-on-surface/90">{children}</p>,
                              strong: ({ children }) => <strong className="font-semibold text-blue-400">{children}</strong>,
                              ul: ({ children }) => <ul className="list-disc pl-5 mb-4 space-y-2 text-on-surface/90">{children}</ul>,
                              li: ({ children }) => <li>{children}</li>,
                              h1: ({ children }) => <h1 className="text-xl font-headline font-medium tracking-tight text-on-surface mb-4">{children}</h1>,
                              h2: ({ children }) => <h2 className="text-lg font-headline font-medium tracking-tight text-on-surface mb-3">{children}</h2>,
                              h3: ({ children }) => <h3 className="text-md font-headline font-medium tracking-tight text-blue-300 mb-2">{children}</h3>,
                            }}
                          >
                            {message.text}
                          </ReactMarkdown>
                        </div>
                        <p className="text-[10px] uppercase tracking-widest text-on-surface-variant pl-1">
                          {message.timestamp} • Archer AI Curator
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              ))}

              {/* Loading State */}
              {isLoading && (
                <div className="flex justify-start gap-3 md:gap-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary-dim flex items-center justify-center shrink-0 opacity-70">
                    <span className="material-symbols-outlined text-on-primary-fixed animate-spin" style={{ fontVariationSettings: "'FILL' 1" }}>
                      sync
                    </span>
                  </div>
                  <div className="max-w-[85%] space-y-2">
                    <div className="bg-blue-500/10 border border-blue-400/20 p-5 rounded-2xl rounded-tl-none">
                      <span className="text-sm text-blue-400 animate-pulse font-medium">Synthesizing intelligence...</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Invisible element to scroll to */}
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
                    className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-primary-container flex items-center justify-center text-on-primary shadow-lg shadow-primary/20 hover:brightness-110 transition-all disabled:opacity-30 disabled:hover:brightness-100 cursor-pointer"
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