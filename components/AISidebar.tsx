"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import axios from "axios";
import ReactMarkdown from "react-markdown";

type Message = {
  id: string;
  role: "user" | "ai";
  text: string;
  timestamp: string;
};

export default function AISidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  
  // NEW: State for the audio player
  const [playingMessageId, setPlayingMessageId] = useState<string | null>(null);
  
  const [chatHistory, setChatHistory] = useState<Message[]>([]);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Initialize and load chat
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

    // Cleanup: Stop audio when component unmounts
    return () => {
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Save chat on change
  useEffect(() => {
    if (isMounted) {
      localStorage.setItem("archerChatHistory", JSON.stringify(chatHistory));
    }
  }, [chatHistory, isMounted]);

  // Scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory, isOpen]);

  // NEW: Stop audio if user closes the sidebar
  useEffect(() => {
    if (!isOpen && typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setPlayingMessageId(null);
    }
  }, [isOpen]);

  // --- NEW: Text-to-Speech Function ---
  const handleSpeak = (text: string, messageId: string) => {
    if (typeof window === "undefined" || !window.speechSynthesis) {
      alert("Your browser does not support text-to-speech.");
      return;
    }

    // If clicking the speaker on the currently playing message, stop it
    if (playingMessageId === messageId) {
      window.speechSynthesis.cancel();
      setPlayingMessageId(null);
      return;
    }

    // Cancel any ongoing speech before starting a new one
    window.speechSynthesis.cancel();

    // Clean markdown before speaking
    const cleanText = text.replace(/([*#_`])/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 1.05; 
    utterance.pitch = 1;

    utterance.onend = () => {
      setPlayingMessageId(null);
    };

    setPlayingMessageId(messageId);
    window.speechSynthesis.speak(utterance);
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    // Stop audio when a new message is sent
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setPlayingMessageId(null);
    }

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

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault(); 
      handleSendMessage();
    }
  };

  const clearChat = () => {
    if (window.confirm("Are you sure you want to clear the chat history?")) {
      // Stop audio on clear
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel();
        setPlayingMessageId(null);
      }

      const resetMessage = [{
        id: Date.now().toString(),
        role: "ai",
        text: "Chat history cleared. How can I help you now?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }];
      setChatHistory(resetMessage as Message[]);
      localStorage.setItem("archerChatHistory", JSON.stringify(resetMessage));
    }
  };

  if (!isMounted) return null;

  return (
    <>
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-8 right-8 z-[70] w-14 h-14 rounded-full bg-gradient-to-tr from-primary to-primary-container shadow-[0_0_20px_rgba(167,165,255,0.4)] flex items-center justify-center cursor-pointer transition-all hover:scale-110 active:scale-95 duration-300"
          aria-label="Open AI Assistant"
        >
          <span className="material-symbols-outlined text-on-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
            auto_awesome
          </span>
        </button>
      )}

      {isOpen && (
        <div
          className="fixed inset-0 z-[75] transition-opacity duration-500"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside
        className={`fixed right-0 top-0 h-full w-full sm:w-[500px] z-[80] bg-slate-900/90 backdrop-blur-2xl shadow-2xl shadow-blue-900/10 flex flex-col p-6 border-l border-outline-variant/10 transition-transform duration-500 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-blue-400">
              auto_awesome
            </span>
            <div>
              <h3 className="font-headline text-lg text-on-surface">
                Archer Intelligence
              </h3>
              <p className="text-[10px] text-blue-400/70 font-label uppercase tracking-widest">
                Premium Curator
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={clearChat} className="p-2 hover:bg-slate-800/40 rounded-lg text-red-400/70 hover:text-red-400 transition-colors cursor-pointer" title="Clear Chat History">
              <span className="material-symbols-outlined text-[20px]">delete</span>
            </button>
            <Link href="/ai" className="p-2 hover:bg-slate-800/40 rounded-lg text-on-surface-variant transition-colors" title="Full Screen View">
              <span className="material-symbols-outlined text-[20px]">open_in_full</span>
            </Link>
            <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-slate-800/40 rounded-lg text-on-surface-variant cursor-pointer transition-colors" aria-label="Close sidebar">
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto space-y-6 px-2 scrollbar-hide">
          {chatHistory.map((message) => (
            <div key={message.id} className={`flex flex-col ${message.role === "user" ? "items-end" : "items-start"}`}>
              <div
                className={`p-4 max-w-[90%] border ${
                  message.role === "user"
                    ? "bg-surface-container-highest rounded-2xl rounded-tr-none border-outline-variant/10"
                    : "bg-blue-500/10 rounded-2xl rounded-tl-none border-blue-400/20"
                }`}
              >
                {message.role === "user" ? (
                  <p className="text-base text-on-surface leading-relaxed whitespace-pre-wrap">
                    {message.text}
                  </p>
                ) : (
                  <div className="text-base text-on-surface leading-relaxed">
                    <ReactMarkdown
                      components={{
                        p: ({ children }) => <p className="mb-3 last:mb-0">{children}</p>,
                        strong: ({ children }) => <strong className="font-semibold text-blue-300">{children}</strong>,
                        ul: ({ children }) => <ul className="list-disc pl-5 mb-3 space-y-1">{children}</ul>,
                        li: ({ children }) => <li>{children}</li>,
                      }}
                    >
                      {message.text}
                    </ReactMarkdown>
                  </div>
                )}
              </div>
              
              {/* NEW: Updated Timestamp and Audio Button Area */}
              <div className="flex items-center gap-3 mt-1 px-2">
                <span className="text-[10px] text-outline">
                  {message.role === "ai" ? "Archer • " : ""}{message.timestamp}
                </span>
                
                {message.role === "ai" && (
                  <button 
                    onClick={() => handleSpeak(message.text, message.id)}
                    className={`flex items-center gap-1 text-[10px] uppercase tracking-widest px-2 py-0.5 rounded transition-colors ${
                      playingMessageId === message.id 
                        ? "bg-blue-500/20 text-blue-400" 
                        : "text-on-surface-variant hover:text-blue-400 hover:bg-surface-container-highest"
                    }`}
                  >
                    <span className="material-symbols-outlined text-[12px]">
                      {playingMessageId === message.id ? "stop_circle" : "volume_up"}
                    </span>
                    {playingMessageId === message.id ? "Stop" : "Listen"}
                  </button>
                )}
              </div>

            </div>
          ))}

          {isLoading && (
            <div className="flex flex-col items-start">
              <div className="bg-blue-500/10 p-4 rounded-2xl rounded-tl-none max-w-[85%] border border-blue-400/20">
                <span className="text-sm text-blue-400 animate-pulse">Thinking...</span>
              </div>
            </div>
          )}
          
          <div ref={chatEndRef} />

          <div className="pt-4 flex flex-wrap gap-2">
            <button onClick={() => setInputValue("Give me today's Top Headlines.")} className="text-[11px] px-3 py-1.5 bg-surface-container-low border border-outline-variant/10 rounded-full text-on-surface-variant hover:border-blue-400/50 hover:text-blue-400 transition-all cursor-pointer">
              Top Headlines
            </button>
            <button onClick={() => setInputValue("What is the biggest business news right now?")} className="text-[11px] px-3 py-1.5 bg-surface-container-low border border-outline-variant/10 rounded-full text-on-surface-variant hover:border-blue-400/50 hover:text-blue-400 transition-all cursor-pointer">
              Business Briefing
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-outline-variant/10 flex-shrink-0">
          <div className="relative">
            <textarea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={isLoading}
              className="w-full bg-surface-container-lowest border border-outline-variant/15 rounded-xl px-4 py-4 pr-12 text-sm text-on-surface focus:ring-1 focus:ring-primary focus:border-primary transition-all resize-none disabled:opacity-50 disabled:cursor-not-allowed"
              placeholder={isLoading ? "Please wait..." : "Ask AI about these briefings..."}
              rows={1}
            />
            <button 
              onClick={handleSendMessage}
              disabled={isLoading || !inputValue.trim()}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-primary p-2 hover:bg-primary/10 rounded-lg transition-all cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                send
              </span>
            </button>
          </div>
          <p className="text-[10px] text-center text-outline mt-4 italic">
            Archer Intelligence uses the latest fetched data. Verify critical info.
          </p>
        </div>
      </aside>
    </>
  );
}