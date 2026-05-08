import { useState } from "react";

const categories = [
  { id: "all", label: "Hammasi", icon: "apps" },
  { id: "prog", label: "Dasturlash", icon: "code" },
  { id: "design", label: "Dizayn", icon: "palette" },
  { id: "math", label: "Matematika", icon: "calculate" },
  { id: "language", label: "Tillar", icon: "language" },
  { id: "science", label: "Fan", icon: "science" },
];

const allCourses = [
  {
    id: 1, title: "Next.js 14 to'liq kurs", instructor: "Jaloliddin B.", students: 1240,
    rating: 4.9, duration: "24 soat", level: "O'rta", cat: "prog",
    color: "primary", tag: "Mashhur",
  },
  {
    id: 2, title: "Figma Master: Dizayn tizimi", instructor: "Malika O.", students: 876,
    rating: 4.8, duration: "18 soat", level: "Boshlang'ich", cat: "design",
    color: "tertiary", tag: "Yangi",
  },
  {
    id: 3, title: "Machine Learning Python", instructor: "Sardor T.", students: 2100,
    rating: 4.7, duration: "40 soat", level: "Murakkab", cat: "prog",
    color: "primary", tag: "Trend",
  },
  {
    id: 4, title: "Algebra va Geometriya", instructor: "Zulfiya K.", students: 540,
    rating: 4.6, duration: "30 soat", level: "Boshlang'ich", cat: "math",
    color: "secondary", tag: null,
  },
  {
    id: 5, title: "IELTS 7.0+ tayyorgarlik", instructor: "Kamola Y.", students: 3200,
    rating: 4.9, duration: "50 soat", level: "O'rta", cat: "language",
    color: "tertiary", tag: "Mashhur",
  },
  {
    id: 6, title: "Flutter Mobil Dasturlash", instructor: "Bobur A.", students: 980,
    rating: 4.8, duration: "35 soat", level: "O'rta", cat: "prog",
    color: "primary", tag: "Yangi",
  },
];

export default function KurslarniKashfEting() {
  const [activeCat, setActiveCat] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = allCourses.filter((c) => {
    const catOk = activeCat === "all" || c.cat === activeCat;
    const searchOk = c.title.toLowerCase().includes(search.toLowerCase());
    return catOk && searchOk;
  });

  const colorMap = {
    primary: { text: "text-primary", bg: "bg-primary/10", badge: "bg-primary-container/20 text-primary border-primary/20" },
    tertiary: { text: "text-tertiary", bg: "bg-tertiary/10", badge: "bg-tertiary-container/20 text-tertiary border-tertiary/20" },
    secondary: { text: "text-secondary", bg: "bg-secondary/10", badge: "bg-secondary-container/20 text-secondary border-secondary/20" },
  };

  const tagColors = {
    Mashhur: "bg-primary-container/30 text-primary border-primary/30",
    Yangi: "bg-tertiary-container/30 text-tertiary border-tertiary/30",
    Trend: "bg-error-container/30 text-error border-error/30",
  };

  return (
    <div className="pb-6">
      {/* Hero */}
      <div className="px-4 pt-6 pb-5 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-container/10 via-transparent to-tertiary/5 pointer-events-none" />
        <div className="absolute top-0 right-0 w-40 h-40 bg-primary/10 blur-[60px] pointer-events-none" />
        <h2 className="font-display font-extrabold text-2xl text-white tracking-tight mb-1 relative z-10">
          Bilimni kengaytiring
        </h2>
        <p className="text-sm text-on-surface-variant mb-4 relative z-10">
          500+ kurs, ekspert o'qituvchilar
        </p>
        {/* Search */}
        <div className="relative z-10">
          <div className="flex items-center gap-3 bg-surface-container rounded-2xl px-4 py-3 border border-white/10 focus-within:border-primary/40 focus-within:shadow-[0_0_15px_rgba(37,99,235,0.15)] transition-all">
            <span className="material-symbols-outlined text-on-surface-variant text-[20px]">search</span>
            <input
              type="text"
              placeholder="Kurs qidirish..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-transparent flex-1 text-sm text-on-surface placeholder:text-on-surface-variant outline-none"
            />
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="px-4 mb-5 overflow-x-auto no-scrollbar">
        <div className="flex gap-2 min-w-max">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCat(cat.id)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                activeCat === cat.id
                  ? "bg-primary-container text-on-primary-container shadow-[0_0_15px_rgba(37,99,235,0.25)]"
                  : "bg-surface-container-high text-on-surface-variant border border-white/5 hover:bg-white/5"
              }`}
            >
              <span className="material-symbols-outlined text-[14px]">{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Course Grid */}
      <div className="px-4 grid grid-cols-1 gap-4">
        {filtered.map((course) => {
          const c = colorMap[course.color];
          return (
            <div key={course.id} className="glass-card rounded-3xl p-5 group hover:border-primary/30 transition-all duration-300 relative overflow-hidden">
              {/* Top row */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    {course.tag && (
                      <span className={`px-2 py-0.5 rounded-lg text-[9px] font-bold tracking-widest uppercase border ${tagColors[course.tag]}`}>
                        {course.tag}
                      </span>
                    )}
                    <span className="text-[10px] text-on-surface-variant">{course.level}</span>
                  </div>
                  <h3 className="font-headline font-bold text-base text-white leading-tight mb-1">
                    {course.title}
                  </h3>
                  <p className="text-xs text-on-surface-variant">{course.instructor}</p>
                </div>
                <button className={`w-10 h-10 flex items-center justify-center rounded-2xl ${c.bg} ${c.text} flex-shrink-0 ml-3 group-hover:shadow-[0_0_15px_rgba(37,99,235,0.25)] transition-all`}>
                  <span className="material-symbols-outlined text-[20px]">add</span>
                </button>
              </div>

              {/* Meta */}
              <div className="flex items-center gap-4 pt-3 border-t border-white/5">
                <div className="flex items-center gap-1 text-on-surface-variant">
                  <span className="material-symbols-outlined text-[14px] text-amber-400" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="text-xs font-semibold text-on-surface">{course.rating}</span>
                </div>
                <div className="flex items-center gap-1 text-on-surface-variant">
                  <span className="material-symbols-outlined text-[14px]">group</span>
                  <span className="text-xs">{course.students.toLocaleString()}</span>
                </div>
                <div className="flex items-center gap-1 text-on-surface-variant">
                  <span className="material-symbols-outlined text-[14px]">schedule</span>
                  <span className="text-xs">{course.duration}</span>
                </div>
              </div>
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div className="glass-card rounded-3xl p-12 text-center">
            <span className="material-symbols-outlined text-5xl text-on-surface-variant mb-3 block">search_off</span>
            <p className="text-on-surface-variant">Kurs topilmadi</p>
          </div>
        )}
      </div>
    </div>
  );
}
