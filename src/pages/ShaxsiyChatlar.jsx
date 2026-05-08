import { useState } from "react";

const contacts = [
  { id: 1, name: "Jaloliddin Bakhtiyorov", role: "Mentor", lastMsg: "Keyingi darsga tayyormisiz?", time: "14:32", unread: 2, online: true, color: "from-blue-500 to-indigo-600" },
  { id: 2, name: "Malika Odilova", role: "Mentor", lastMsg: "Figma faylini yubordim", time: "12:15", unread: 0, online: true, color: "from-purple-500 to-pink-600" },
  { id: 3, name: "Sardor Toshmatov", role: "O'qituvchi", lastMsg: "Vazifangiz baholandi ✓", time: "Kecha", unread: 1, online: false, color: "from-emerald-500 to-teal-600" },
  { id: 4, name: "Kamola Yusupova", role: "O'qituvchi", lastMsg: "Test natijalari tayyor", time: "2 kun", unread: 0, online: false, color: "from-orange-500 to-amber-600" },
];

const mockMessages = [
  { id: 1, from: "them", text: "Salom! Keyingi darsga tayyormisiz?", time: "14:30" },
  { id: 2, from: "me", text: "Ha, tayyorman! Qachon boshlaymiz?", time: "14:31" },
  { id: 3, from: "them", text: "15:00 da Zoom orqali. Link yuboraman.", time: "14:32" },
  { id: 4, from: "me", text: "Rahmat! Kutaman.", time: "14:33" },
];

export default function ShaxsiyChatlar() {
  const [selectedChat, setSelectedChat] = useState(null);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState(mockMessages);

  const sendMessage = () => {
    if (!message.trim()) return;
    setMessages((prev) => [...prev, { id: Date.now(), from: "me", text: message, time: new Date().toLocaleTimeString("uz", { hour: "2-digit", minute: "2-digit" }) }]);
    setMessage("");
  };

  if (selectedChat) {
    const contact = contacts.find((c) => c.id === selectedChat);
    return (
      <div className="flex flex-col h-[calc(100vh-136px)]">
        {/* Chat Header */}
        <div className="flex items-center gap-3 px-4 py-4 border-b border-white/10 bg-surface-container-low/50 backdrop-blur-lg">
          <button
            onClick={() => setSelectedChat(null)}
            className="w-9 h-9 flex items-center justify-center rounded-xl text-on-surface-variant hover:bg-white/5 transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">arrow_back</span>
          </button>
          <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${contact.color} flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}>
            {contact.name.charAt(0)}
          </div>
          <div className="flex-1">
            <p className="font-bold text-sm text-on-surface">{contact.name}</p>
            <p className="text-xs text-on-surface-variant">{contact.online ? "Online" : "Oflayn"}</p>
          </div>
          <button className="w-9 h-9 flex items-center justify-center rounded-xl text-on-surface-variant hover:bg-white/5 transition-colors">
            <span className="material-symbols-outlined text-[20px]">more_vert</span>
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.from === "me" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[75%] px-4 py-2.5 rounded-2xl ${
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
          ))}
        </div>

        {/* Input */}
        <div className="px-4 py-3 border-t border-white/10 bg-surface-container-low/50 backdrop-blur-lg">
          <div className="flex items-center gap-3 bg-surface-container rounded-2xl px-4 py-3 border border-white/10 focus-within:border-primary/40 transition-all">
            <input
              type="text"
              placeholder="Xabar yozing..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              className="flex-1 bg-transparent text-sm text-on-surface placeholder:text-on-surface-variant outline-none"
            />
            <button
              onClick={sendMessage}
              className="w-8 h-8 flex items-center justify-center rounded-xl bg-primary-container text-on-primary-container hover:shadow-[0_0_10px_rgba(37,99,235,0.3)] transition-all"
            >
              <span className="material-symbols-outlined text-[18px]">send</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 pt-5 pb-6">
      <h2 className="font-display font-bold text-xl text-on-surface tracking-tight mb-5">Shaxsiy chatlar</h2>

      {/* Search */}
      <div className="flex items-center gap-3 bg-surface-container rounded-2xl px-4 py-3 border border-white/10 focus-within:border-primary/40 transition-all mb-5">
        <span className="material-symbols-outlined text-on-surface-variant text-[20px]">search</span>
        <input
          type="text"
          placeholder="Qidirish..."
          className="bg-transparent flex-1 text-sm text-on-surface placeholder:text-on-surface-variant outline-none"
        />
      </div>

      {/* Contact List */}
      <div className="flex flex-col gap-2">
        {contacts.map((contact) => (
          <button
            key={contact.id}
            onClick={() => setSelectedChat(contact.id)}
            className="glass-card rounded-2xl p-4 flex items-center gap-4 hover:border-primary/30 transition-all text-left w-full"
          >
            <div className="relative flex-shrink-0">
              <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${contact.color} flex items-center justify-center text-white font-bold`}>
                {contact.name.charAt(0)}
              </div>
              {contact.online && (
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-background" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-start">
                <p className="font-bold text-sm text-on-surface">{contact.name}</p>
                <span className="text-[10px] text-on-surface-variant">{contact.time}</span>
              </div>
              <p className="text-xs text-on-surface-variant truncate">{contact.lastMsg}</p>
            </div>
            {contact.unread > 0 && (
              <div className="w-5 h-5 rounded-full bg-primary-container flex items-center justify-center flex-shrink-0">
                <span className="text-[10px] font-bold text-on-primary-container">{contact.unread}</span>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
