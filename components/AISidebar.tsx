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
  
  // State for the audio player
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

  // Stop audio if user closes the sidebar
  useEffect(() => {
    if (!isOpen && typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setPlayingMessageId(null);
    }
  }, [isOpen]);

  // --- Text-to-Speech Function ---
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
  // Changed to a soothing Indigo-to-Purple gradient with a softer shadow
  className="fixed bottom-8 right-8 z-[70] w-14 h-14 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 shadow-lg shadow-indigo-500/25 flex items-center justify-center cursor-pointer transition-all hover:scale-110 active:scale-95 duration-300"
  aria-label="Open AI Assistant"
>
  {/* The white icon remains crisp and easy to read */}
  <span className="material-symbols-outlined text-white text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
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
        /* Changed from bg-slate-900/90 to bg-surface-container/95 */
        className={`fixed right-0 top-0 h-full w-full sm:w-[500px] z-[80] bg-surface-container-high  shadow-2xl shadow-primary/10 flex flex-col p-6 border-l border-outline-variant/30 transition-transform duration-500 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            {/* Changed from text-blue-400 to text-primary */}
            <span className="material-symbols-outlined text-primary transition-colors duration-300">
              auto_awesome
            </span>
            <div>
              <h3 className="font-headline text-lg text-on-surface transition-colors duration-300">
                Archer Intelligence
              </h3>
              {/* Changed from text-blue-400/70 to text-primary/80 */}
              <p className="text-[10px] text-primary/80 font-label uppercase tracking-widest transition-colors duration-300">
                Premium Curator
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {/* Changed hover bg and text to use surface-variant and error variables */}
            <button onClick={clearChat} className="p-2 hover:bg-surface-variant rounded-lg text-error/80 hover:text-error transition-colors cursor-pointer" title="Clear Chat History">
              <span className="material-symbols-outlined text-[20px]">delete</span>
            </button>
            <Link href="/ai" className="p-2 hover:bg-surface-variant rounded-lg text-on-surface-variant hover:text-on-surface transition-colors" title="Full Screen View">
              <span className="material-symbols-outlined text-[20px]">open_in_full</span>
            </Link>
            <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-surface-variant rounded-lg text-on-surface-variant hover:text-on-surface cursor-pointer transition-colors" aria-label="Close sidebar">
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto space-y-6 px-2 scrollbar-hide">
          {chatHistory.map((message) => (
            <div key={message.id} className={`flex flex-col ${message.role === "user" ? "items-end" : "items-start"}`}>
              <div
                className={`p-4 max-w-[90%] border transition-colors duration-300 ${
                  message.role === "user"
                    ? "bg-surface-container-highest rounded-2xl rounded-tr-none border-outline-variant/20"
                    // Changed from bg-blue-500/10 border-blue-400/20 to primary/10
                    : "bg-primary/10 rounded-2xl rounded-tl-none border-primary/20"
                }`}
              >
                {message.role === "user" ? (
                  <p className="text-base text-on-surface leading-relaxed whitespace-pre-wrap transition-colors duration-300">
                    {message.text}
                  </p>
                ) : (
                  <div className="text-base text-on-surface leading-relaxed transition-colors duration-300">
                    <ReactMarkdown
                      components={{
                        p: ({ children }) => <p className="mb-3 last:mb-0">{children}</p>,
                        // Changed from text-blue-300 to text-primary
                        strong: ({ children }) => <strong className="font-semibold text-primary">{children}</strong>,
                        ul: ({ children }) => <ul className="list-disc pl-5 mb-3 space-y-1">{children}</ul>,
                        li: ({ children }) => <li>{children}</li>,
                      }}
                    >
                      {message.text}
                    </ReactMarkdown>
                  </div>
                )}
              </div>
              
              {/* Timestamp and Audio Button Area */}
              <div className="flex items-center gap-3 mt-1 px-2">
                <span className="text-[10px] text-outline transition-colors duration-300">
                  {message.role === "ai" ? "Archer • " : ""}{message.timestamp}
                </span>
                
                {message.role === "ai" && (
                  <button 
                    onClick={() => handleSpeak(message.text, message.id)}
                    className={`flex items-center gap-1 text-[10px] uppercase tracking-widest px-2 py-0.5 rounded transition-colors duration-300 ${
                      playingMessageId === message.id 
                        // Changed from bg-blue-500/20 text-blue-400 to primary theme
                        ? "bg-primary/20 text-primary font-bold" 
                        : "text-on-surface-variant hover:text-primary hover:bg-surface-variant"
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
              {/* Changed from bg-blue-500/10 border-blue-400/20 to primary theme */}
              <div className="bg-primary/10 p-4 rounded-2xl rounded-tl-none max-w-[85%] border border-primary/20 transition-colors duration-300">
                <span className="text-sm text-primary animate-pulse font-medium">Thinking...</span>
              </div>
            </div>
          )}
          
          <div ref={chatEndRef} />

          <div className="pt-4 flex flex-wrap gap-2">
            {/* Changed from hover:border-blue-400/50 hover:text-blue-400 to hover:border-primary hover:text-primary */}
            <button onClick={() => setInputValue("Give me today's Top Headlines.")} className="text-[11px] px-3 py-1.5 bg-surface-container-low border border-outline-variant/30 rounded-full text-on-surface-variant hover:border-primary hover:text-primary transition-all cursor-pointer">
              Top Headlines
            </button>
            <button onClick={() => setInputValue("What is the biggest business news right now?")} className="text-[11px] px-3 py-1.5 bg-surface-container-low border border-outline-variant/30 rounded-full text-on-surface-variant hover:border-primary hover:text-primary transition-all cursor-pointer">
              Business Briefing
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-outline-variant/20 flex-shrink-0 transition-colors duration-300">
          <div className="relative">
            <textarea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={isLoading}
              /* Text area explicitly using theme variables */
              className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-4 py-4 pr-12 text-sm text-on-surface placeholder:text-on-surface-variant focus:ring-1 focus:ring-primary focus:border-primary transition-all resize-none disabled:opacity-50 disabled:cursor-not-allowed"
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
          <p className="text-[10px] text-center text-outline mt-4 italic transition-colors duration-300">
            Archer Intelligence uses the latest fetched data. Verify critical info.
          </p>
        </div>
      </aside>
    </>
  );
}