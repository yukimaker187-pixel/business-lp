const works = [
  {
    id: "01",
    title: "Lumina Fashion",
    category: "EC / Web Design",
    year: "2025",
    bg: "bg-[#1A1A2E]",
    accent: "bg-[#C8FF00]",
    description: "ラグジュアリーファッションブランドのECサイト全体のデザイン・開発。",
  },
  {
    id: "02",
    title: "Arcus Capital",
    category: "Corporate / Branding",
    year: "2024",
    bg: "bg-[#1C2B1E]",
    accent: "bg-[#6FE89A]",
    description: "投資会社のコーポレートサイト。信頼感と先進性を両立したデザイン。",
  },
  {
    id: "03",
    title: "Nori Restaurant",
    category: "Restaurant / Web Design",
    year: "2024",
    bg: "bg-[#2B1A0F]",
    accent: "bg-[#FFBB5C]",
    description: "東京の日本料理店。料理の美しさをそのままウェブへ。",
  },
  {
    id: "04",
    title: "Forma App",
    category: "SaaS / Landing Page",
    year: "2025",
    bg: "bg-[#0F1B2B]",
    accent: "bg-[#60C7FF]",
    description: "タスク管理SaaSのランディングページ。コンバージョン最適化を重視。",
  },
];

export default function Works() {
  return (
    <section id="works" className="bg-[#F0EFEA] py-28 md:py-36">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <p className="text-[#C8FF00] bg-[#0D0D0D] inline-block text-xs font-medium tracking-[0.2em] uppercase px-2 py-1 mb-4">
              Works
            </p>
            <h2 className="text-[#0D0D0D] text-4xl md:text-5xl font-bold tracking-tighter leading-tight">
              制作実績
            </h2>
          </div>
          <a
            href="#contact"
            className="text-sm font-medium text-[#0D0D0D] border-b border-[#0D0D0D] pb-0.5 hover:opacity-50 transition-opacity self-start md:self-auto"
          >
            すべての実績を見る →
          </a>
        </div>

        {/* Works grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {works.map((work) => (
            <div
              key={work.id}
              className={`${work.bg} group relative overflow-hidden cursor-pointer`}
              style={{ aspectRatio: "4/3" }}
            >
              {/* Decorative shapes */}
              <div className="absolute inset-0 flex items-center justify-center opacity-10">
                <span className="text-white text-[12rem] font-bold tracking-tighter select-none">
                  {work.id}
                </span>
              </div>
              <div
                className={`absolute top-8 right-8 w-16 h-16 rounded-full ${work.accent} opacity-70 group-hover:scale-150 transition-transform duration-500`}
              />
              <div
                className={`absolute bottom-16 left-12 w-8 h-8 ${work.accent} opacity-40 rotate-45 group-hover:opacity-80 transition-opacity duration-500`}
              />

              {/* Content overlay */}
              <div className="absolute inset-0 p-8 flex flex-col justify-between">
                <div className="flex items-start justify-between">
                  <span className="text-white/40 text-xs tracking-widest uppercase">
                    {work.year}
                  </span>
                  <span className="w-8 h-8 flex items-center justify-center border border-white/20 group-hover:bg-white/10 group-hover:rotate-45 transition-all duration-300">
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                      className="text-white"
                    >
                      <path
                        d="M1 11L11 1M11 1H1M11 1V11"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </div>

                <div>
                  <p className="text-white/50 text-xs tracking-wider uppercase mb-2">
                    {work.category}
                  </p>
                  <h3 className="text-white text-2xl md:text-3xl font-bold tracking-tight">
                    {work.title}
                  </h3>
                  <p className="text-white/40 text-sm mt-2 max-w-xs leading-relaxed group-hover:text-white/60 transition-colors">
                    {work.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
