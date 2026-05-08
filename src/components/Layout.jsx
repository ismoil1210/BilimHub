export default function Layout({ activePage, setActivePage, children }) {
  const navItems = [
    { id: "lenta", icon: "home", label: "Lenta" },
    { id: "kurslarim", icon: "school", label: "Kurslarim" },
    { id: "kashf", icon: "explore", label: "Kashf et" },
    { id: "chatlar", icon: "chat", label: "Chatlar" },
    { id: "ai", icon: "auto_awesome", label: "AI" },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Top App Bar */}
      <header className="fixed top-0 w-full z-50 flex items-center justify-between px-6 py-3 bg-surface-container-low/80 backdrop-blur-xl border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-primary-container/20 border border-primary/20 flex items-center justify-center overflow-hidden">
            <div className="w-full h-full bg-gradient-to-br from-primary/40 to-primary-container/20 flex items-center justify-center">
              <span className="text-primary text-xs font-bold">BH</span>
            </div>
          </div>
          <h1 className="text-xl font-display font-bold text-primary tracking-tighter">BilimHub</h1>
        </div>
        <div className="flex items-center gap-2">
          <button className="w-10 h-10 flex items-center justify-center rounded-xl text-primary hover:bg-white/5 transition-colors">
            <span className="material-symbols-outlined text-[22px]">military_tech</span>
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-xl text-on-surface-variant hover:bg-white/5 transition-colors">
            <span className="material-symbols-outlined text-[22px]">notifications</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-[68px] pb-20 flex-1">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 w-full z-50 bg-surface-container-low/90 backdrop-blur-xl border-t border-white/10">
        <div className="flex items-center justify-around px-2 py-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-2xl transition-all duration-200 ${
                activePage === item.id
                  ? "text-primary bg-primary/10"
                  : "text-on-surface-variant hover:text-on-surface hover:bg-white/5"
              }`}
            >
              <span
                className="material-symbols-outlined text-[24px]"
                style={{
                  fontVariationSettings: activePage === item.id
                    ? "'FILL' 1, 'wght' 500, 'GRAD' 0, 'opsz' 24"
                    : "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24",
                }}
              >
                {item.icon}
              </span>
              <span className={`text-[10px] font-medium leading-none ${activePage === item.id ? "text-primary" : ""}`}>
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
