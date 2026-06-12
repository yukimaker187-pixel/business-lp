const values = [
  {
    title: "Simplicity",
    description: "余計なものを削ぎ落とし、本質だけを残す。シンプルさの中に宿る美しさを追求します。",
  },
  {
    title: "Craftsmanship",
    description: "細部まで丁寧に。ピクセル単位のこだわりが、質の高いプロダクトを生み出します。",
  },
  {
    title: "Strategy",
    description: "美しいだけでなく、目的を達成するデザイン。ビジネスゴールと体験を繋ぎます。",
  },
];

export default function About() {
  return (
    <section id="about" className="bg-[#FAFAF8] py-28 md:py-36">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left */}
          <div>
            <p className="text-[#C8FF00] bg-[#0D0D0D] inline-block text-xs font-medium tracking-[0.2em] uppercase px-2 py-1 mb-6">
              About
            </p>
            <h2 className="text-[#0D0D0D] text-4xl md:text-5xl font-bold tracking-tighter leading-tight mb-8">
              デザインで、
              <br />
              世界を変える。
            </h2>
            <p className="text-[#777] text-base leading-relaxed mb-6">
              Kouyaは2017年に東京で設立されたWebデザインスタジオです。スタートアップから大手企業まで、120社以上のブランドと共に、デジタル体験の創造に取り組んできました。
            </p>
            <p className="text-[#777] text-base leading-relaxed mb-10">
              私たちのアプローチは、ビジネスの本質を理解することから始まります。深いリサーチと戦略的な思考を基盤に、ユーザーの心を動かすデザインを追求します。
            </p>

            <a
              href="#contact"
              className="inline-flex items-center gap-3 px-7 py-3.5 bg-[#0D0D0D] text-white text-sm font-semibold hover:bg-[#C8FF00] hover:text-[#0D0D0D] transition-colors"
            >
              一緒に働きましょう
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M1 13L13 1M13 1H1M13 1V13"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>

          {/* Right */}
          <div className="flex flex-col justify-between gap-10">
            {/* Values */}
            <div className="flex flex-col gap-0 divide-y divide-[#0D0D0D]/10">
              {values.map((value, i) => (
                <div key={value.title} className="py-6 group">
                  <div className="flex items-start gap-4">
                    <span className="text-[#0D0D0D]/20 text-sm font-bold mt-0.5">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-[#0D0D0D] text-lg font-bold mb-1.5 group-hover:text-[#0D0D0D]/70 transition-colors">
                        {value.title}
                      </h3>
                      <p className="text-[#777] text-sm leading-relaxed">
                        {value.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Team visual */}
            <div className="bg-[#0D0D0D] p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#C8FF00] opacity-20 blur-3xl" />
              <p className="text-[#C8FF00] text-xs tracking-[0.2em] uppercase mb-3">Team</p>
              <p className="text-white text-3xl font-bold tracking-tight mb-1">
                少数精鋭の
              </p>
              <p className="text-white text-3xl font-bold tracking-tight text-[#C8FF00]">
                プロフェッショナル
              </p>
              <p className="text-white/40 text-sm mt-4 leading-relaxed">
                デザイナー・エンジニア・ストラテジストが連携し、<br />
                一貫した品質でプロジェクトを推進します。
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
