export default function Contact() {
  return (
    <section id="contact" className="bg-[#0D0D0D] py-28 md:py-40 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C8FF00] opacity-[0.06] blur-[150px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10">
        <div className="max-w-3xl">
          <p className="text-[#C8FF00] text-xs font-medium tracking-[0.2em] uppercase mb-6">
            Contact
          </p>
          <h2 className="text-white text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter leading-tight mb-8">
            一緒に、
            <br />
            作りましょう。
          </h2>
          <p className="text-white/50 text-lg leading-relaxed mb-12 max-w-xl">
            新規プロジェクトのご相談、お見積もり、その他お問い合わせはお気軽にどうぞ。
            通常2営業日以内にご返信いたします。
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="mailto:hello@kouya.design"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#C8FF00] text-[#0D0D0D] text-sm font-semibold hover:bg-white transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M1.5 3.5H14.5V12.5H1.5V3.5Z"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
                <path
                  d="M1.5 3.5L8 9L14.5 3.5"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
              </svg>
              hello@kouya.design
            </a>
            <a
              href="#"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 border border-white/20 text-white text-sm font-semibold hover:border-white/50 transition-colors"
            >
              お問い合わせフォーム →
            </a>
          </div>
        </div>

        {/* Bottom info */}
        <div className="mt-24 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-8">
          {[
            { label: "Email", value: "hello@kouya.design" },
            { label: "Location", value: "Tokyo, Japan" },
            { label: "Business Hours", value: "月–金  9:00–18:00" },
          ].map((info) => (
            <div key={info.label}>
              <p className="text-white/30 text-xs tracking-widest uppercase mb-2">{info.label}</p>
              <p className="text-white/70 text-sm">{info.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
