/**
 * HeroSection - Full-bleed editorial hero
 * Design: Dark overlay on smart fabric image, large Playfair Display title
 * Colors: White text on dark image, gold accent
 */

import { useEffect, useRef, useState } from "react";

export default function HeroSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleScrollDown = () => {
    const el = document.querySelector("#overview");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        backgroundImage: `url(https://d2xsxph8kpxj0f.cloudfront.net/309863137891349614/WyRs6hgqtqxNFgavivaNED/hero-bg-PjUduMAjQBVMoskg6WDXME.webp)`,
        backgroundSize: "cover",
        backgroundPosition: "center 30%",
      }}
    >
      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.12_0.05_155)]/90 via-[oklch(0.12_0.05_155)]/70 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.12_0.05_155)]/60 via-transparent to-transparent" />

      {/* Content */}
      <div className="container relative z-10 pt-24 pb-20">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <div
            className={`flex items-center gap-3 mb-8 transition-all duration-700 delay-100 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <div className="w-10 h-px bg-[oklch(0.72_0.12_75)]" />
            <span className="font-data text-xs tracking-[0.25em] uppercase text-[oklch(0.72_0.12_75)]">
              中国市场深度洞察报告 · 2026
            </span>
          </div>

          {/* Main Title */}
          <h1
            className={`font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6 transition-all duration-700 delay-200 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            智能传感
            <br />
            <span className="text-[oklch(0.72_0.12_75)] italic">织物市场</span>
            <br />
            深度洞察
          </h1>

          {/* Subtitle */}
          <p
            className={`font-serif-cn text-lg md:text-xl text-white/80 leading-relaxed mb-10 max-w-xl transition-all duration-700 delay-300 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            探索科技与纺织的交汇点：市场规模、技术路线、应用前景与政策环境全景解析
          </p>

          {/* Stats row */}
          <div
            className={`flex flex-wrap gap-8 mb-12 transition-all duration-700 delay-400 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            {[
              { value: "24.3亿", label: "2025全球市场规模（美元）" },
              { value: "14.9%", label: "预测期复合年增长率" },
              { value: "84.8亿", label: "2034全球市场预测（美元）" },
            ].map((stat) => (
              <div key={stat.label} className="border-l-2 border-[oklch(0.72_0.12_75)] pl-4">
                <div className="font-data text-3xl font-bold text-white">{stat.value}</div>
                <div className="font-sans-cn text-xs text-white/60 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <button
            onClick={handleScrollDown}
            className={`group flex items-center gap-3 transition-all duration-700 delay-500 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <span className="font-sans-cn text-sm font-medium text-white/90 group-hover:text-[oklch(0.72_0.12_75)] transition-colors">
              深入阅读报告
            </span>
            <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center group-hover:border-[oklch(0.72_0.12_75)] group-hover:bg-[oklch(0.72_0.12_75)]/10 transition-all">
              <svg className="w-4 h-4 text-white group-hover:text-[oklch(0.72_0.12_75)] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </button>
        </div>
      </div>

      {/* Bottom scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <span className="font-data text-xs tracking-widest text-white uppercase">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-white to-transparent" />
      </div>
    </section>
  );
}
