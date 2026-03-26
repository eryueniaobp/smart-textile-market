/**
 * PolicyOutlook - Policy environment and future trends
 * Design: Mixed layout, timeline for policies, trend cards
 * Colors: Ivory bg, forest green, gold
 */

import { useEffect, useRef, useState } from "react";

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

const policies = [
  {
    year: "2025",
    month: "6月",
    name: "《纺织工业数字化转型实施方案》",
    issuer: "工信部等六部门",
    desc: "推动行业高端化、智能化、绿色化、融合化发展，加大对新型智能纤维（集无线能量采集、信息感知与传输于一体）的研究与应用支持。",
    highlight: "智能纤维",
  },
  {
    year: "2025",
    month: "全年",
    name: "《新材料产业发展行动计划》",
    issuer: "工信部",
    desc: "将柔性电子材料、导电纤维等列为重点支持方向，推动新材料与纺织产业深度融合，加快智能传感材料的产业化进程。",
    highlight: "柔性电子",
  },
  {
    year: "2026",
    month: "起",
    name: '"十五五"规划导向',
    issuer: "国家发改委",
    desc: '强调"加快高水平科技自立自强、引领发展新质生产力"，推动传统技术改造升级，促进制造业数智化转型，将绿色低碳作为核心准则。',
    highlight: "新质生产力",
  },
  {
    year: "2026",
    month: "持续",
    name: "《中国制造2025》延续政策",
    issuer: "国务院",
    desc: "持续推进纺织行业智能制造，支持企业建设智能工厂和数字化车间，鼓励产学研用协同创新，加快智能织物关键技术突破。",
    highlight: "智能制造",
  },
];

const futureTrends = [
  {
    icon: "🧬",
    title: "个性化健康管理",
    timeframe: "2026-2028",
    desc: "基于用户生理数据提供定制化健康管理方案，智能织物将成为个人健康数字孪生的核心数据入口。",
    maturity: 65,
  },
  {
    icon: "🔋",
    title: "自供能织物",
    timeframe: "2027-2030",
    desc: "摩擦纳米发电机与热电转换技术成熟，实现织物自供能，彻底解决可穿戴设备续航痛点。",
    maturity: 45,
  },
  {
    icon: "🌿",
    title: "绿色可持续",
    timeframe: "2026-2030",
    desc: "建立有效的资源回收与再利用机制，应用生物降解导电材料，推动智能织物全生命周期绿色化。",
    maturity: 40,
  },
  {
    icon: "🛡️",
    title: "多功能复合防护",
    timeframe: "2028-2032",
    desc: "融合防弹、防刺、防辐射、生命体征监测于一体的多功能防护服，在军事与特种作业领域率先落地。",
    maturity: 35,
  },
  {
    icon: "🤖",
    title: "AI驱动智能决策",
    timeframe: "2026-2029",
    desc: "边缘AI芯片与织物传感器深度融合，实现从数据采集到智能决策的全链路本地化处理，响应时间毫秒级。",
    maturity: 55,
  },
  {
    icon: "🌐",
    title: "织物互联网络",
    timeframe: "2029-2035",
    desc: "多件智能织物协同组网，形成人体局域网（BAN），与智慧城市基础设施无缝对接，实现环境感知与人机交互新范式。",
    maturity: 25,
  },
];

export default function PolicyOutlook() {
  const { ref, inView } = useInView();

  return (
    <section id="outlook" className="py-24 bg-[oklch(0.94_0.015_90)]" ref={ref}>
      <div className="container">
        {/* Section header */}
        <div className={`mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-px bg-[oklch(0.72_0.12_75)]" />
            <span className="font-data text-xs tracking-[0.2em] uppercase text-[oklch(0.72_0.12_75)]">Section 05</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[oklch(0.22_0.01_60)] mb-4">
            政策环境与未来展望
          </h2>
          <p className="font-serif-cn text-lg text-[oklch(0.42_0.01_60)] max-w-2xl leading-relaxed">
            政策红利持续释放，技术突破加速落地，中国智能传感织物市场正迎来历史性发展机遇窗口。
          </p>
        </div>

        {/* Policy timeline */}
        <div className={`mb-20 transition-all duration-700 delay-100 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <h3 className="font-display text-2xl font-semibold text-[oklch(0.22_0.01_60)] mb-8">政策时间线</h3>
          <div className="relative">
            <div className="absolute left-[88px] top-0 bottom-0 w-px bg-[oklch(0.88_0.015_90)] hidden md:block" />
            <div className="space-y-6">
              {policies.map((policy, i) => (
                <div
                  key={policy.name}
                  className={`flex gap-6 transition-all duration-700 ${inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}
                  style={{ transitionDelay: `${200 + i * 120}ms` }}
                >
                  <div className="hidden md:flex flex-col items-end w-20 flex-shrink-0 pt-1">
                    <div className="font-data text-sm font-bold text-[oklch(0.32_0.09_155)]">{policy.year}</div>
                    <div className="font-sans-cn text-xs text-[oklch(0.62_0.015_60)]">{policy.month}</div>
                  </div>
                  <div className="hidden md:flex items-start pt-2 flex-shrink-0">
                    <div className="w-3 h-3 rounded-full bg-[oklch(0.72_0.12_75)] border-2 border-white shadow-sm" />
                  </div>
                  <div className="flex-1 bg-white rounded-xl p-5 shadow-sm border border-[oklch(0.88_0.015_90)] hover:shadow-md transition-shadow">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                      <h4 className="font-display text-base font-semibold text-[oklch(0.22_0.01_60)]">{policy.name}</h4>
                      <div className="flex items-center gap-2">
                        <span className="font-data text-xs px-2.5 py-1 rounded-full bg-[oklch(0.94_0.015_90)] text-[oklch(0.32_0.09_155)]">
                          {policy.highlight}
                        </span>
                        <span className="font-sans-cn text-xs text-[oklch(0.62_0.015_60)]">{policy.issuer}</span>
                      </div>
                    </div>
                    <p className="font-sans-cn text-sm text-[oklch(0.52_0.015_60)] leading-relaxed">{policy.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Future trends */}
        <div className={`transition-all duration-700 delay-500 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <h3 className="font-display text-2xl font-semibold text-[oklch(0.22_0.01_60)] mb-8">六大未来趋势</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {futureTrends.map((trend, i) => (
              <div
                key={trend.title}
                className="bg-white rounded-xl p-6 border border-[oklch(0.88_0.015_90)] hover:shadow-md transition-all duration-300 group"
                style={{ transitionDelay: `${600 + i * 80}ms` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="text-3xl">{trend.icon}</div>
                  <span className="font-data text-xs text-[oklch(0.62_0.015_60)] bg-[oklch(0.94_0.015_90)] px-2 py-1 rounded-full">
                    {trend.timeframe}
                  </span>
                </div>
                <h4 className="font-display text-base font-semibold text-[oklch(0.22_0.01_60)] mb-2 group-hover:text-[oklch(0.32_0.09_155)] transition-colors">
                  {trend.title}
                </h4>
                <p className="font-sans-cn text-sm text-[oklch(0.52_0.015_60)] leading-relaxed mb-4">{trend.desc}</p>
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="font-data text-xs text-[oklch(0.62_0.015_60)]">技术成熟度</span>
                    <span className="font-data text-xs font-bold text-[oklch(0.32_0.09_155)]">{trend.maturity}%</span>
                  </div>
                  <div className="h-1.5 bg-[oklch(0.94_0.015_90)] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-1000"
                      style={{
                        width: inView ? `${trend.maturity}%` : "0%",
                        backgroundColor: trend.maturity > 50 ? "oklch(0.32 0.09 155)" : "oklch(0.72 0.12 75)",
                        transitionDelay: `${700 + i * 80}ms`,
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
