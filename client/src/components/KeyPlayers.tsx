/**
 * KeyPlayers - Competitive landscape and key companies
 * Design: Light ivory section, card grid with category tabs
 * Colors: Ivory bg, forest green accents, gold highlights
 */

import { useEffect, useRef, useState } from "react";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

const categories = [
  {
    type: "智能传感器企业",
    color: "oklch(0.32 0.09 155)",
    companies: [
      { name: "汉威科技", desc: "国内气体传感器龙头，布局柔性传感器领域" },
      { name: "森霸传感", desc: "红外传感器专家，拓展可穿戴应用" },
      { name: "敏芯股份", desc: "MEMS麦克风与压力传感器领先企业" },
      { name: "歌尔股份", desc: "声学传感器巨头，布局智能穿戴生态" },
    ],
  },
  {
    type: "纺织与服装企业",
    color: "oklch(0.55 0.10 75)",
    companies: [
      { name: "山东如意", desc: "国内纺织龙头，积极布局智能纺织品研发" },
      { name: "安踏集团", desc: "国内运动品牌，开发智能运动服装系列" },
      { name: "耐克（Nike）", desc: "Nike Adapt系列智能鞋，引领运动科技" },
      { name: "阿迪达斯", desc: "与科技公司合作开发智能运动服装" },
    ],
  },
  {
    type: "科研与创新机构",
    color: "oklch(0.42 0.08 155)",
    companies: [
      { name: "东华大学", desc: "张坤教授团队：热电纺织品、能量收集织物" },
      { name: "青岛大学", desc: "田明伟教授团队：压力监测纺织品" },
      { name: "复旦大学", desc: "纤维芯片突破，将功能性纤维集成计算能力" },
      { name: "Siren Care", desc: "糖尿病足部监测智能袜子，已商业化落地" },
    ],
  },
];

const competitiveRadarData = [
  { subject: "技术研发", 中国: 80, 北美: 90, 欧洲: 85 },
  { subject: "制造能力", 中国: 95, 北美: 70, 欧洲: 75 },
  { subject: "成本优势", 中国: 92, 北美: 55, 欧洲: 60 },
  { subject: "市场规模", 中国: 75, 北美: 88, 欧洲: 70 },
  { subject: "政策支持", 中国: 88, 北美: 72, 欧洲: 80 },
  { subject: "品牌影响", 中国: 65, 北美: 92, 欧洲: 85 },
];

export default function KeyPlayers() {
  const { ref, inView } = useInView();
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <section id="players" className="py-24 bg-[oklch(0.98_0.008_90)]" ref={ref}>
      <div className="container">
        {/* Section header */}
        <div className={`mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-px bg-[oklch(0.72_0.12_75)]" />
            <span className="font-data text-xs tracking-[0.2em] uppercase text-[oklch(0.72_0.12_75)]">Section 04</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[oklch(0.22_0.01_60)] mb-4">
            竞争格局
          </h2>
          <p className="font-serif-cn text-lg text-[oklch(0.42_0.01_60)] max-w-2xl leading-relaxed">
            中国智能传感织物市场呈现"科研机构引领创新、制造企业规模化落地、国际品牌引进竞争"的多元格局。
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Left: Radar chart */}
          <div className={`lg:col-span-2 transition-all duration-700 delay-100 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-[oklch(0.88_0.015_90)] h-full">
              <h3 className="font-display text-xl font-semibold text-[oklch(0.22_0.01_60)] mb-2">
                全球竞争力对比
              </h3>
              <p className="font-sans-cn text-sm text-[oklch(0.52_0.015_60)] mb-6">
                中国 vs 北美 vs 欧洲
              </p>
              <ResponsiveContainer width="100%" height={280}>
                <RadarChart data={competitiveRadarData}>
                  <PolarGrid stroke="oklch(0.92 0.004 90)" />
                  <PolarAngleAxis
                    dataKey="subject"
                    tick={{ fontSize: 11, fontFamily: "Noto Sans SC", fill: "oklch(0.52 0.015 60)" }}
                  />
                  <Radar
                    name="中国"
                    dataKey="中国"
                    stroke="oklch(0.32 0.09 155)"
                    fill="oklch(0.32 0.09 155)"
                    fillOpacity={0.25}
                    strokeWidth={2}
                  />
                  <Radar
                    name="北美"
                    dataKey="北美"
                    stroke="oklch(0.72 0.12 75)"
                    fill="oklch(0.72 0.12 75)"
                    fillOpacity={0.15}
                    strokeWidth={1.5}
                    strokeDasharray="4 2"
                  />
                  <Radar
                    name="欧洲"
                    dataKey="欧洲"
                    stroke="oklch(0.55 0.10 75)"
                    fill="oklch(0.55 0.10 75)"
                    fillOpacity={0.1}
                    strokeWidth={1.5}
                    strokeDasharray="2 2"
                  />
                  <Tooltip
                    contentStyle={{
                      fontFamily: "Noto Sans SC",
                      fontSize: 12,
                      borderRadius: 8,
                      border: "1px solid oklch(0.88 0.015 90)",
                    }}
                  />
                </RadarChart>
              </ResponsiveContainer>
              <div className="flex justify-center gap-6 mt-2">
                {[
                  { label: "中国", color: "oklch(0.32 0.09 155)" },
                  { label: "北美", color: "oklch(0.72 0.12 75)" },
                  { label: "欧洲", color: "oklch(0.55 0.10 75)" },
                ].map((l) => (
                  <div key={l.label} className="flex items-center gap-1.5">
                    <div className="w-3 h-0.5" style={{ backgroundColor: l.color }} />
                    <span className="font-sans-cn text-xs text-[oklch(0.52_0.015_60)]">{l.label}</span>
                  </div>
                ))}
              </div>
              <p className="font-sans-cn text-xs text-[oklch(0.62_0.015_60)] mt-4 text-center">
                中国在制造能力与成本优势上领先，技术研发与品牌影响力仍有提升空间
              </p>
            </div>
          </div>

          {/* Right: Company cards */}
          <div className={`lg:col-span-3 transition-all duration-700 delay-200 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            {/* Category tabs */}
            <div className="flex flex-wrap gap-2 mb-6">
              {categories.map((cat, i) => (
                <button
                  key={cat.type}
                  onClick={() => setActiveCategory(i)}
                  className={`px-4 py-2 rounded-full font-sans-cn text-sm font-medium transition-all duration-200 ${
                    activeCategory === i
                      ? "text-white shadow-sm"
                      : "bg-[oklch(0.94_0.015_90)] text-[oklch(0.42_0.01_60)] hover:bg-[oklch(0.90_0.015_90)]"
                  }`}
                  style={activeCategory === i ? { backgroundColor: cat.color } : {}}
                >
                  {cat.type}
                </button>
              ))}
            </div>

            {/* Company grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {categories[activeCategory].companies.map((company, i) => (
                <div
                  key={company.name}
                  className="bg-white rounded-xl p-5 border border-[oklch(0.88_0.015_90)] hover:shadow-md hover:border-current transition-all duration-300 group"
                  style={{ transitionDelay: `${i * 60}ms` }}
                >
                  <div
                    className="w-8 h-1 rounded-full mb-3 transition-all duration-300 group-hover:w-12"
                    style={{ backgroundColor: categories[activeCategory].color }}
                  />
                  <h4 className="font-display text-base font-semibold text-[oklch(0.22_0.01_60)] mb-2">
                    {company.name}
                  </h4>
                  <p className="font-sans-cn text-sm text-[oklch(0.52_0.015_60)] leading-relaxed">
                    {company.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Summary note */}
            <div
              className="mt-6 p-4 rounded-xl border-l-4 bg-[oklch(0.94_0.015_90)]"
              style={{ borderLeftColor: categories[activeCategory].color }}
            >
              <p className="font-serif-cn text-sm text-[oklch(0.42_0.01_60)] leading-relaxed">
                {activeCategory === 0 &&
                  "国内传感器企业正加速向柔性、可穿戴方向转型，汉威科技、歌尔股份等龙头企业已布局智能织物传感器研发，形成从芯片到模组的完整能力。"}
                {activeCategory === 1 &&
                  "纺织与服装企业是智能织物商业化的核心推手，国内品牌借助供应链优势快速迭代，国际品牌则以技术溢价占据高端市场。"}
                {activeCategory === 2 &&
                  "高校与科研机构是中国智能织物创新的重要源头，东华大学、复旦大学等在国际顶级期刊发表多项突破性成果，推动技术从实验室走向产业化。"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
