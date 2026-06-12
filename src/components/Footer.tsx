const links = {
  navigation: [
    { label: "Works", href: "#works" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],
  social: [
    { label: "Twitter / X", href: "#" },
    { label: "Instagram", href: "#" },
    { label: "Behance", href: "#" },
    { label: "LinkedIn", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#0D0D0D] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-2">
            <a href="#" className="text-white text-2xl font-bold tracking-tighter block mb-4">
              Kouya
            </a>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              デジタルを美しくする、Webデザインスタジオ。
              東京を拠点に、世界中のブランドと共に創ります。
            </p>
          </div>

          {/* Nav */}
          <div>
            <p className="text-white/30 text-xs tracking-widest uppercase mb-5">Navigation</p>
            <ul className="flex flex-col gap-3">
              {links.navigation.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/60 text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <p className="text-white/30 text-xs tracking-widest uppercase mb-5">Social</p>
            <ul className="flex flex-col gap-3">
              {links.social.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/60 text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/25 text-xs">
            © {new Date().getFullYear()} Kouya Design Studio. All rights reserved.
          </p>
          <p className="text-white/25 text-xs">Crafted with care in Tokyo</p>
        </div>
      </div>
    </footer>
  );
}
