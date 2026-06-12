const services = [
  {
    number: "01",
    title: "Web Design",
    description:
      "ブランドの個性を活かしたビジュアルデザイン。ユーザーの心を動かす、洗練されたUIを提供します。",
    tags: ["UI Design", "Visual Design", "Prototyping"],
  },
  {
    number: "02",
    title: "UX Design",
    description:
      "ユーザーリサーチからワイヤーフレーム、プロトタイプまで。使いやすさと美しさを両立した体験設計。",
    tags: ["User Research", "Wireframe", "Usability"],
  },
  {
    number: "03",
    title: "Development",
    description:
      "Next.js・React を中心としたモダンなフロントエンド開発。パフォーマンスと保守性を重視した実装。",
    tags: ["Next.js", "React", "TypeScript"],
  },
  {
    number: "04",
    title: "Branding",
    description:
      "ロゴ・カラー・タイポグラフィなど、ブランドの核となるビジュアルアイデンティティを構築します。",
    tags: ["Logo", "Identity", "Guidelines"],
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-[#FAFAF8] py-28 md:py-36">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <p className="text-[#C8FF00] bg-[#0D0D0D] inline-block text-xs font-medium tracking-[0.2em] uppercase px-2 py-1 mb-4">
              Services
            </p>
            <h2 className="text-[#0D0D0D] text-4xl md:text-5xl font-bold tracking-tighter leading-tight">
              提供するサービス
            </h2>
          </div>
          <p className="text-[#777] text-base max-w-xs leading-relaxed">
            企画から開発・運用まで、Webに関わる全プロセスをワンストップで対応します。
          </p>
        </div>

        {/* Service cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#0D0D0D]/10">
          {services.map((service) => (
            <div
              key={service.number}
              className="bg-[#FAFAF8] p-8 md:p-10 group hover:bg-[#0D0D0D] transition-colors duration-300"
            >
              <div className="flex items-start justify-between mb-8">
                <span className="text-[#0D0D0D]/20 group-hover:text-white/20 text-5xl font-bold tracking-tighter transition-colors">
                  {service.number}
                </span>
                <span className="w-8 h-8 flex items-center justify-center border border-[#0D0D0D]/20 group-hover:border-white/20 group-hover:rotate-45 transition-all duration-300">
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    className="text-[#0D0D0D] group-hover:text-white transition-colors"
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

              <h3 className="text-[#0D0D0D] group-hover:text-white text-2xl font-bold tracking-tight mb-3 transition-colors">
                {service.title}
              </h3>
              <p className="text-[#777] group-hover:text-white/50 text-sm leading-relaxed mb-6 transition-colors">
                {service.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-3 py-1 border border-[#0D0D0D]/15 group-hover:border-white/20 text-[#0D0D0D]/60 group-hover:text-white/40 transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
