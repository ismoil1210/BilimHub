import { useState, useRef, useEffect } from "react";

const suggestions = [
  "React Hooks ni tushuntir",
  "Python list comprehension misol",
  "CSS Grid vs Flexbox",
  "Algoritmlar murakkabligi",
];

const initialMessages = [
  {
    id: 1, from: "ai",
    text: "Salom! Men BilimHub AI yordamchisiman. Dasturlash, matematika, dizayn yoki boshqa fanlar bo'yicha savollaringizga javob beraman. Qanday yordam kerak?",
  },
];

export default function AIYordamchi() {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const sendMessage = async (text) => {
    const msg = text || input.trim();
    if (!msg) return;
    setInput("");

    setMessages((prev) => [...prev, { id: Date.now(), from: "user", text: msg }]);
    setIsTyping(true);

    // Simulate AI response
    await new Promise((r) => setTimeout(r, 1200));

    const responses = {
      "React Hooks ni tushuntir": "React Hooks — bu funksional komponentlarda state va lifecycle metodlardan foydalanish imkonini beruvchi maxsus funksiyalar.\n\n**Eng ko'p ishlatiladiganlar:**\n• `useState` — lokal state boshqarish\n• `useEffect` — yon ta'sirlar (API calls, subscriptions)\n• `useCallback` — funksiyalarni memoize qilish\n• `useMemo` — qiymatlarni memoize qilish\n\nMisol: `const [count, setCount] = useState(0);`",
    };

    const aiText = responses[msg] || `"${msg}" haqida quyidagini aytishim mumkin:\n\nBu mavzu bo'yicha to'liq ma'lumot olish uchun tegishli kursimizni ko'rib chiqing. Men sizga asosiy tushunchalarni tushuntirishga yordam berishim mumkin. Qaysi jihatni batafsil tushuntirshimni xohlaysiz?`;

    setIsTyping(false);
    setMessages((prev) => [...prev, { id: Date.now() + 1, from: "ai", text: aiText }]);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-136px)]">
      {/* Header */}
      <div className="px-4 py-4 border-b border-white/10 bg-surface-container-low/50 backdrop-blur-lg">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-container to-primary/50 flex items-center justify-center shadow-[0_0_15px_rgba(37,99,235,0.3)]">
            <span className="material-symbols-outlined text-[20px] text-on-primary-container" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
          </div>
          <div>
            <p className="font-bold text-sm text-on-surface">BilimHub AI</p>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <p className="text-xs text-on-surface-variant">Faol</p>
            </div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-5 flex flex-col gap-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex gap-3 ${msg.from === "user" ? "justify-end" : "justify-start"}`}>
            {msg.from === "ai" && (
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary-container/40 to-primary/20 flex items-center justify-center flex-shrink-0 mt-1 border border-primary/20">
                <span className="material-symbols-outlined text-[14px] text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
              </div>
            )}
            <div className={`max-w-[80%] ${msg.from === "user" ? "" : ""}`}>
              <div className={`px-4 py-3 rounded-2xl ${
                msg.from === "user"
                  ? "bg-primary-container text-on-primary-container rounded-br-sm"
                  : "bg-surface-container-high text-on-surface rounded-bl-sm border border-white/5"
              }`}>
                <p className="text-sm leading-relaxed whitespace-pre-line">{msg.text}</p>
              </div>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex gap-3 justify-start">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary-container/40 to-primary/20 flex items-center justify-center flex-shrink-0 border border-primary/20">
              <span className="material-symbols-outlined text-[14px] text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
            </div>
            <div className="px-4 py-3 bg-surface-container-high rounded-2xl rounded-bl-sm border border-white/5 flex items-center gap-1.5">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="w-1.5 h-1.5 rounded-full bg-on-surface-variant animate-bounce"
                  style={{ animationDelay: `${i * 150}ms` }}
                />
              ))}
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Suggestions (only show if few messages) */}
      {messages.length <= 2 && (
        <div className="px-4 pb-2 overflow-x-auto no-scrollbar">
          <div className="flex gap-2 min-w-max">
            {suggestions.map((s) => (
              <button
                key={s}
                onClick={() => sendMessage(s)}
                className="px-3 py-2 rounded-xl bg-surface-container-high text-xs text-on-surface-variant border border-white/5 hover:border-primary/30 hover:text-primary transition-all whitespace-nowrap"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="px-4 py-3 border-t border-white/10 bg-surface-container-low/50 backdrop-blur-lg">
        <div className="flex items-center gap-3 bg-surface-container rounded-2xl px-4 py-3 border border-white/10 focus-within:border-primary/40 focus-within:shadow-[0_0_15px_rgba(37,99,235,0.1)] transition-all">
          <input
            type="text"
            placeholder="AI ga savol bering..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            className="flex-1 bg-transparent text-sm text-on-surface placeholder:text-on-surface-variant outline-none"
          />
          <button
            onClick={() => sendMessage()}
            disabled={!input.trim()}
            className={`w-8 h-8 flex items-center justify-center rounded-xl transition-all ${
              input.trim()
                ? "bg-primary-container text-on-primary-container hover:shadow-[0_0_10px_rgba(37,99,235,0.3)]"
                : "bg-surface-container-high text-on-surface-variant opacity-50"
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">send</span>
          </button>
        </div>
      </div>
    </div>
  );
}
