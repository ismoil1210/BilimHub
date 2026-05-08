import { useState } from "react";

const groups = [
  {
    id: 1, name: "React Developers UZ", members: 342, category: "Dasturlash",
    lastMsg: "useCallback vs useMemo farqi?", time: "5 daqiqa", unread: 8,
    color: "primary", icon: "code",
  },
  {
    id: 2, name: "UI/UX Dizaynerlar", members: 218, category: "Dizayn",
    lastMsg: "Figma 2024 yangiliklari haqida", time: "23 daqiqa", unread: 3,
    color: "tertiary", icon: "palette",
  },
  {
    id: 3, name: "Python & Data Science", members: 567, category: "Dasturlash",
    lastMsg: "Pandas 2.0 da yangiliklar bor!", time: "1 soat", unread: 0,
    color: "primary", icon: "data_object",
  },
  {
    id: 4, name: "IELTS Tayyorgarlik", members: 124, category: "Tillar",
    lastMsg: "Writing Task 2 tips", time: "2 soat", unread: 12,
    color: "secondary", icon: "language",
  },
];

const groupMessages = [
  { id: 1, author: "Alisher M.", from: "them", text: "useCallback vs useMemo farqi nimada?", time: "14:25", color: "from-blue-500 to-indigo-600" },
  { id: 2, author: "Barno T.", from: "them", text: "useCallback funksiyalar uchun, useMemo qiymatlar uchun.", time: "14:27", color: "from-purple-500 to-pink-600" },
  { id: 3, author: "Siz", from: "me", text: "To'g'ri! useMemo expensive hisoblashlarni cache qiladi.", time: "14:30", color: "" },
  { id: 4, author: "Jasur K.", from: "them", text: "Misol bilan tushuntira olasizmi?", time: "14:31", color: "from-emerald-500 to-teal-600" },
];

export default function MuhokamaChatlar() {
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState(groupMessages);

  const colorMap = {
    primary: { bg: "bg-primary/10", text: "text-primary", iconBg: "bg-primary-container/20 text-primary" },
    tertiary: { bg: "bg-tertiary/10", text: "text-tertiary", iconBg: "bg-tertiary-container/20 text-tertiary" },
    secondary: { bg: "bg-secondary/10", text: "text-secondary", iconBg: "bg-secondary-container/20 text-secondary" },
  };

  const sendMessage = () => {
    if (!message.trim()) return;
    setMessages((prev) => [...prev, {
      id: Date.now(), author: "Siz", from: "me", text: message,
      time: new Date().toLocaleTimeString("uz", { hour: "2-digit", minute: "2-digit" }),
      color: "",
    }]);
    setMessage("");
  };

  if (selectedGroup) {
    const group = groups.find((g) => g.id === selectedGroup);
    return (
      <div className="flex flex-col h-[calc(100vh-136px)]">
        {/* Header */}
        <div className="flex items-center gap-3 px-4 py-4 border-b border-white/10 bg-surface-container-low/50 backdrop-blur-lg">
          <button onClick={() => setSelectedGroup(null)} className="w-9 h-9 flex items-center justify-center rounded-xl text-on-surface-variant hover:bg-white/5">
            <span className="material-symbols-outlined text-[20px]">arrow_back</span>
          </button>
          <div className={`w-10 h-10 rounded-xl ${colorMap[group.color].iconBg} flex items-center justify-center flex-shrink-0`}>
            <span className="material-symbols-outlined text-[20px]">{group.icon}</span>
          </div>
          <div className="flex-1">
            <p className="font-bold text-sm text-on-surface">{group.name}</p>
            <p className="text-xs text-on-surface-variant">{group.members} a'zo</p>
          </div>
          <button className="w-9 h-9 flex items-center justify-center rounded-xl text-on-surface-variant hover:bg-white/5">
            <span className="material-symbols-outlined text-[20px]">more_vert</span>
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex gap-2 ${msg.from === "me" ? "justify-end" : "justify-start"}`}>
              {msg.from !== "me" && (
                <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${msg.color} flex items-center justify-center text-white text-xs font-bold flex-shrink-0 mt-1`}>
                  {msg.author.charAt(0)}
                </div>
              )}
              <div className={`max-w-[70%] ${msg.from === "me" ? "" : ""}`}>
                {msg.from !== "me" && (
                  <p className="text-[10px] text-on-surface-variant mb-1 ml-1">{msg.author}</p>
                )}
                <div className={`px-4 py-2.5 rounded-2xl ${
                  msg.from === "me"
                    ? "bg-primary-container text-on-primary-container rounded-br-sm"
                    : "bg-surface-container-high text-on-surface rounded-bl-sm border border-white/5"
                }`}>
                  <p className="text-sm leading-relaxed">{msg.text}</p>
                  <p className={`text-[10px] mt-1 ${msg.from === "me" ? "text-on-primary-container/60" : "text-on-surface-variant"}`}>
                    {msg.time}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="px-4 py-3 border-t border-white/10 bg-surface-container-low/50 backdrop-blur-lg">
          <div className="flex items-center gap-3 bg-surface-container rounded-2xl px-4 py-3 border border-white/10 focus-within:border-primary/40 transition-all">
            <input
              type="text"
              placeholder="Guruhga yozing..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              className="flex-1 bg-transparent text-sm text-on-surface placeholder:text-on-surface-variant outline-none"
            />
            <button onClick={sendMessage} className="w-8 h-8 flex items-center justify-center rounded-xl bg-primary-container text-on-primary-container hover:shadow-[0_0_10px_rgba(37,99,235,0.3)] transition-all">
              <span className="material-symbols-outlined text-[18px]">send</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 pt-5 pb-6">
      <h2 className="font-display font-bold text-xl text-on-surface tracking-tight mb-5">Muhokama guruhlari</h2>

      {/* Search */}
      <div className="flex items-center gap-3 bg-surface-container rounded-2xl px-4 py-3 border border-white/10 focus-within:border-primary/40 transition-all mb-5">
        <span className="material-symbols-outlined text-on-surface-variant text-[20px]">search</span>
        <input type="text" placeholder="Guruh qidirish..." className="bg-transparent flex-1 text-sm text-on-surface placeholder:text-on-surface-variant outline-none" />
      </div>

      {/* Groups */}
      <div className="flex flex-col gap-3">
        {groups.map((group) => {
          const c = colorMap[group.color];
          return (
            <button
              key={group.id}
              onClick={() => setSelectedGroup(group.id)}
              className="glass-card rounded-2xl p-4 flex items-center gap-4 hover:border-primary/30 transition-all text-left w-full"
            >
              <div className={`w-12 h-12 rounded-2xl ${c.iconBg} flex items-center justify-center flex-shrink-0`}>
                <span className="material-symbols-outlined text-[22px]">{group.icon}</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start mb-1">
                  <p className="font-bold text-sm text-on-surface">{group.name}</p>
                  <span className="text-[10px] text-on-surface-variant">{group.time}</span>
                </div>
                <p className="text-xs text-on-surface-variant truncate mb-1">{group.lastMsg}</p>
                <div className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-[11px] text-on-surface-variant">group</span>
                  <span className="text-[10px] text-on-surface-variant">{group.members} a'zo</span>
                </div>
              </div>
              {group.unread > 0 && (
                <div className="w-6 h-6 rounded-full bg-primary-container flex items-center justify-center flex-shrink-0">
                  <span className="text-[10px] font-bold text-on-primary-container">{group.unread}</span>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
