import { useState } from "react";

const categories = ["Hammasi", "Dasturlash", "Dizayn", "Matematika", "Fizika", "Ingliz tili"];

const posts = [
  {
    id: 1,
    author: "Jaloliddin Bakhtiyorov",
    role: "Senior Frontend Developer",
    category: "Dasturlash",
    categoryColor: "primary",
    title: "React Asoslari: Komponentlar va Hooklar olami",
    content: "Zamonaviy web-ilovalar yaratishning eng samarali usuli — bu komponentlarga asoslangan yondashuv. Ushbu darsda useState va useEffect hooklarining chuqur ishlash prinsiplarini va ularni qanday qilib optimallashtirishni ko'rib chiqamiz.",
    likes: 128,
    comments: 34,
    featured: true,
  },
  {
    id: 2,
    author: "Malika Odilova",
    role: "Lead Designer",
    category: "Dizayn",
    categoryColor: "tertiary",
    title: "Figma: Auto Layout sirlari",
    content: "Dizaynerlar uchun eng muhim vositalardan biri bu moslashuvchan maketlar. Auto Layout yordamida har qanday ekran o'lchamiga mos dizayn yaratishni o'rganamiz.",
    likes: 89,
    comments: 21,
    featured: false,
  },
  {
    id: 3,
    author: "Sardor Toshmatov",
    role: "Data Scientist",
    category: "Dasturlash",
    categoryColor: "primary",
    title: "Python bilan Ma'lumotlar Tahlili",
    content: "Pandas va NumPy kutubxonalari yordamida katta hajmdagi ma'lumotlarni tahlil qilish. Real loyihalar asosida amaliy ko'nikmalar.",
    likes: 203,
    comments: 57,
    featured: false,
  },
  {
    id: 4,
    author: "Zulfiya Karimova",
    role: "Math Educator",
    category: "Matematika",
    categoryColor: "secondary",
    title: "Integral Hisob: Amaliy Masalalar",
    content: "Integrallarni hayotiy masalalar bilan bog'lash. Fizika va muhandislikda integralni qo'llash usullari. Vizual tushuntirishlar bilan.",
    likes: 156,
    comments: 43,
    featured: false,
  },
];

const avatarColors = [
  "from-blue-500 to-indigo-600",
  "from-purple-500 to-pink-600",
  "from-emerald-500 to-teal-600",
  "from-orange-500 to-amber-600",
];

export default function AsosiyLenta() {
  const [activeCategory, setActiveCategory] = useState("Hammasi");
  const [likedPosts, setLikedPosts] = useState(new Set());
  const [savedPosts, setSavedPosts] = useState(new Set());

  const toggleLike = (id) => {
    setLikedPosts((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const toggleSave = (id) => {
    setSavedPosts((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const filtered = activeCategory === "Hammasi"
    ? posts
    : posts.filter((p) => p.category === activeCategory);

  return (
    <div className="min-h-screen pb-6">
      {/* Filter Chips */}
      <div className="px-4 pt-5 mb-6 overflow-x-auto no-scrollbar">
        <div className="flex gap-2 min-w-max">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                activeCategory === cat
                  ? "bg-primary-container text-on-primary-container shadow-[0_0_15px_rgba(37,99,235,0.3)]"
                  : "bg-surface-container-high text-on-surface-variant border border-white/5 hover:bg-white/5"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Feed Grid */}
      <div className="px-4 grid grid-cols-1 gap-4">
        {filtered.map((post, idx) => (
          <article
            key={post.id}
            className={`glass-card rounded-3xl p-5 flex flex-col gap-4 group relative overflow-hidden transition-all duration-300 ${
              post.featured ? "border-primary/20" : ""
            }`}
          >
            {/* Ambient glow for featured */}
            {post.featured && (
              <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 blur-[60px] -z-0 pointer-events-none group-hover:bg-primary/10 transition-all duration-500" />
            )}

            {/* Header */}
            <div className="flex justify-between items-start relative z-10">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${avatarColors[idx % 4]} flex items-center justify-center text-white text-sm font-bold border border-white/10 flex-shrink-0`}>
                  {post.author.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-bold text-on-surface">{post.author}</p>
                  <p className="text-xs text-on-surface-variant">{post.role}</p>
                </div>
              </div>
              <span
                className={`px-3 py-1 rounded-lg text-[10px] font-bold tracking-widest uppercase border ${
                  post.categoryColor === "primary"
                    ? "bg-primary-container/20 text-primary border-primary/20"
                    : post.categoryColor === "tertiary"
                    ? "bg-tertiary-container/20 text-tertiary border-tertiary/20"
                    : "bg-secondary-container/20 text-secondary border-secondary/20"
                }`}
              >
                {post.category}
              </span>
            </div>

            {/* Content */}
            <div className="relative z-10">
              <h2 className={`font-headline font-bold text-white mb-2 tracking-tight leading-tight ${post.featured ? "text-xl" : "text-lg"}`}>
                {post.title}
              </h2>
              <p className="text-sm text-on-surface-variant leading-relaxed line-clamp-3">
                {post.content}
              </p>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between pt-3 border-t border-white/5 relative z-10">
              <div className="flex gap-4">
                <button
                  onClick={() => toggleLike(post.id)}
                  className={`flex items-center gap-1.5 transition-colors ${likedPosts.has(post.id) ? "text-primary" : "text-on-surface-variant hover:text-primary"}`}
                >
                  <span
                    className="material-symbols-outlined text-[18px]"
                    style={{ fontVariationSettings: likedPosts.has(post.id) ? "'FILL' 1" : "'FILL' 0" }}
                  >
                    thumb_up
                  </span>
                  <span className="text-xs font-medium">{post.likes + (likedPosts.has(post.id) ? 1 : 0)}</span>
                </button>
                <button className="flex items-center gap-1.5 text-on-surface-variant hover:text-primary transition-colors">
                  <span className="material-symbols-outlined text-[18px]">forum</span>
                  <span className="text-xs font-medium">{post.comments}</span>
                </button>
              </div>
              <button
                onClick={() => toggleSave(post.id)}
                className={`flex items-center gap-1.5 transition-colors ${savedPosts.has(post.id) ? "text-primary" : "text-on-surface-variant hover:text-primary"}`}
              >
                <span
                  className="material-symbols-outlined text-[18px]"
                  style={{ fontVariationSettings: savedPosts.has(post.id) ? "'FILL' 1" : "'FILL' 0" }}
                >
                  bookmark
                </span>
                <span className="text-xs font-medium">Saqlash</span>
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
