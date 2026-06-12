export default function Hero() {
  return (
    <section className="relative min-h-screen bg-[#0D0D0D] flex flex-col justify-end overflow-hidden">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Accent circle */}
      <div className="absolute top-1/3 right-[-10%] w-[500px] h-[500px] rounded-full bg-[#C8FF00] opacity-10 blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 pb-20 pt-36 w-full">
        {/* Tag */}
        <p className="text-[#C8FF00] text-xs font-medium tracking-[0.2em] uppercase mb-8">
          Web Design Studio
        </p>

        {/* Headline */}
        <h1 className="text-white text-6xl sm:text-7xl md:text-8xl lg:text-[9rem] font-bold leading-[1.0] tracking-tighter mb-10">
          デジタルを、
          <br />
          <span className="text-[#C8FF00]">美しく</span>する。
        </h1>

        {/* Subtext + CTA row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
          <p className="text-white/50 text-lg max-w-md leading-relaxed">
            Kouyaは、ブランドのビジョンを洗練されたウェブ体験へと変換する
            <br />
            Webデザインスタジオです。
          </p>

          <div className="flex items-center gap-4">
            <a
              href="#works"
              className="px-7 py-3.5 bg-[#C8FF00] text-[#0D0D0D] text-sm font-semibold hover:bg-white transition-colors"
            >
              実績を見る
            </a>
            <a
              href="#contact"
              className="px-7 py-3.5 border border-white/30 text-white text-sm font-semibold hover:border-white/60 transition-colors"
            >
              お問い合わせ
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-20 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex gap-8">
            {[
              { num: "120+", label: "Projects" },
              { num: "8", label: "Years" },
              { num: "98%", label: "Satisfaction" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-white text-2xl font-bold tracking-tight">{stat.num}</p>
                <p className="text-white/40 text-xs mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
          <p className="text-white/25 text-xs">Tokyo, Japan</p>
        </div>
      </div>
    </section>
  );
}
