import { useState } from "react";

const stats = [
  { icon: "schedule", label: "Sarfangan vaqt", value: "24s 45d", color: "primary" },
  { icon: "workspace_premium", label: "Yutuqlar", value: "12 nishon", color: "tertiary" },
  { icon: "local_fire_department", label: "Kunlik faollik", value: "5 kun", color: "error" },
];

const courses = [
  {
    id: 1,
    title: "React.js Mukammal Kurs",
    instructor: "Jaloliddin B.",
    progress: 68,
    totalLessons: 42,
    completedLessons: 28,
    category: "Dasturlash",
    color: "primary",
    lastActivity: "2 soat oldin",
  },
  {
    id: 2,
    title: "UI/UX Dizayn Asoslari",
    instructor: "Malika O.",
    progress: 35,
    totalLessons: 30,
    completedLessons: 11,
    category: "Dizayn",
    color: "tertiary",
    lastActivity: "Kecha",
  },
  {
    id: 3,
    title: "Python Data Science",
    instructor: "Sardor T.",
    progress: 90,
    totalLessons: 50,
    completedLessons: 45,
    category: "Dasturlash",
    color: "primary",
    lastActivity: "3 kun oldin",
  },
  {
    id: 4,
    title: "Ingliz tili: B2 daraja",
    instructor: "Kamola Y.",
    progress: 15,
    totalLessons: 60,
    completedLessons: 9,
    category: "Til",
    color: "secondary",
    lastActivity: "1 hafta oldin",
  },
];

const tabs = ["Faol", "Tugallangan", "Arxiv"];

export default function MeningKurslarim() {
  const [activeTab, setActiveTab] = useState("Faol");

  const colorMap = {
    primary: {
      bg: "bg-primary/10",
      text: "text-primary",
      progress: "bg-gradient-to-r from-primary-container to-primary",
      badge: "bg-primary-container/20 text-primary border-primary/20",
      glow: "shadow-[0_0_12px_rgba(37,99,235,0.2)]",
    },
    tertiary: {
      bg: "bg-tertiary/10",
      text: "text-tertiary",
      progress: "bg-gradient-to-r from-tertiary-container to-tertiary",
      badge: "bg-tertiary-container/20 text-tertiary border-tertiary/20",
      glow: "shadow-[0_0_12px_rgba(188,72,0,0.2)]",
    },
    secondary: {
      bg: "bg-secondary/10",
      text: "text-secondary",
      progress: "bg-gradient-to-r from-secondary-container to-secondary",
      badge: "bg-secondary-container/20 text-secondary border-secondary/20",
      glow: "",
    },
    error: {
      bg: "bg-error/10",
      text: "text-error",
      progress: "bg-gradient-to-r from-error-container to-error",
      badge: "",
      glow: "",
    },
  };

  return (
    <div className="px-4 pt-5 pb-6">
      {/* Stats */}
      <section className="mb-8">
        <h2 className="font-display font-bold text-xl mb-4 text-on-surface tracking-tight">
          O'qish statistikasi
        </h2>
        <div className="grid grid-cols-3 gap-3">
          {stats.map((stat) => {
            const c = colorMap[stat.color];
            return (
              <div key={stat.label} className="glass-card rounded-2xl p-4 flex flex-col gap-3">
                <div className={`w-10 h-10 rounded-xl ${c.bg} flex items-center justify-center ${c.text}`}>
                  <span className="material-symbols-outlined text-[20px]">{stat.icon}</span>
                </div>
                <div>
                  <p className="text-on-surface-variant text-[10px] font-medium leading-tight">{stat.label}</p>
                  <p className="text-base font-display font-bold text-on-surface">{stat.value}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 bg-surface-container rounded-2xl p-1">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2 rounded-xl text-sm font-medium transition-all ${
              activeTab === tab
                ? "bg-surface-container-high text-on-surface shadow-sm"
                : "text-on-surface-variant hover:text-on-surface"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Course Cards */}
      <div className="flex flex-col gap-4">
        {courses.map((course) => {
          const c = colorMap[course.color];
          return (
            <div key={course.id} className="glass-card rounded-3xl p-5 group hover:border-primary/30 transition-all duration-300">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <span className={`inline-block px-2.5 py-1 rounded-lg text-[10px] font-bold tracking-widest uppercase border mb-2 ${c.badge}`}>
                    {course.category}
                  </span>
                  <h3 className="font-headline font-bold text-base text-white leading-tight">
                    {course.title}
                  </h3>
                  <p className="text-xs text-on-surface-variant mt-1">{course.instructor}</p>
                </div>
                <button className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/5 text-on-surface-variant hover:text-primary hover:bg-primary/10 transition-all ml-3 flex-shrink-0">
                  <span className="material-symbols-outlined text-[18px]">play_arrow</span>
                </button>
              </div>

              {/* Progress */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs text-on-surface-variant">
                    {course.completedLessons}/{course.totalLessons} dars
                  </span>
                  <span className={`text-xs font-bold ${c.text}`}>{course.progress}%</span>
                </div>
                <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${c.progress} transition-all duration-500`}
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
                <p className="text-[10px] text-on-surface-variant mt-2">
                  <span className="material-symbols-outlined text-[12px] align-middle mr-1">history</span>
                  {course.lastActivity}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
