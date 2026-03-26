/**
 * MarketOverview - Market size, growth data, and trend analysis
 * Design: Asymmetric layout, large numbers, recharts area chart
 * Colors: Ivory bg, forest green, gold accents
 */

import { useEffect, useRef, useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
} from "recharts";

const globalMarketData = [
  { year: "2021", value: 1.4 },
  { year: "2022", value: 1.7 },
  { year: "2023", value: 2.0 },
  { year: "2024", value: 2.3 },
  { year: "2025", value: 2.43 },
  { year: "2026", value: 2.79, forecast: true },
  { year: "2028", value: 4.2, forecast: true },
  { year: "2030", value: 5.8, forecast: true },
  { year: "2032", value: 7.1, forecast: true },
  { year: "2034", value: 8.48, forecast: true },
];

const regionalData = [
  { region: "北美", share: 37, color: "oklch(0.32 0.09 155)" },
  { region: "欧洲", share: 29, color: "oklch(0.42 0.08 155)" },
  { region: "亚太", share: 28, color: "oklch(0.72 0.12 75)" },
  { region: "其他", share: 6, color: "oklch(0.65 0.015 60)" },
];

const keyDrivers = [
  {
    icon: "🏥",
    title: "医疗健康需求",
    desc: "全球老龄化与慢性病管理推动远程健康监测需求，智能织物成为非侵入式生理监测的理想载体。",
  },
  {
    icon: "⚡",
    title: "技术成本下降",
    desc: "柔性传感器、导电纤维与微型化电子元件的制造成本持续降低，商业化门槛显著下降。",
  },
  {
    icon: "🇨🇳",
    title: "中国制造优势",
    desc: "中国拥有完整的纺织产业链与庞大的制造能力，叠加政策支持，形成强大的产业竞争优势。",
  },
  {
    icon: "🤖",
    title: "AI与IoT融合",
    desc: "人工智能算法与物联网技术的深度融合，使智能织物从数据采集升级为智能决策终端。",
  },
];

function useInView(threshold = 0.2) {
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

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-[oklch(0.88_0.015_90)] shadow-lg rounded-lg p-3">
        <p className="font-data text-xs text-[oklch(0.52_0.015_60)] mb-1">{label}年</p>
        <p className="font-data text-base font-bold text-[oklch(0.32_0.09_155)]">
          ${payload[0].value}B
        </p>
        {payload[0].payload.forecast && (
          <p className="font-sans-cn text-xs text-[oklch(0.72_0.12_75)]">预测值</p>
        )}
      </div>
    );
  }
  return null;
};

export default function MarketOverview() {
  const { ref, inView } = useInView();

  return (
    <section id="overview" className="py-24 bg-[oklch(0.98_0.008_90)]" ref={ref}>
      <div className="container">
        {/* Section header */}
        <div className={`mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-px bg-[oklch(0.72_0.12_75)]" />
            <span className="font-data text-xs tracking-[0.2em] uppercase text-[oklch(0.72_0.12_75)]">Section 01</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[oklch(0.22_0.01_60)] mb-4">
            市场概况与规模
          </h2>
          <p className="font-serif-cn text-lg text-[oklch(0.42_0.01_60)] max-w-2xl leading-relaxed">
            智能传感织物正从实验室走向大规模商业化，全球市场呈现强劲增长态势，亚太地区尤以中国为核心引擎。
          </p>
        </div>

        {/* Main content: asymmetric two-column */}
        <div className="grid lg:grid-cols-5 gap-12 mb-20">
          {/* Left: Chart */}
          <div className={`lg:col-span-3 transition-all duration-700 delay-100 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-[oklch(0.88_0.015_90)]">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="font-display text-xl font-semibold text-[oklch(0.22_0.01_60)]">全球市场规模趋势</h3>
                  <p className="font-sans-cn text-sm text-[oklch(0.52_0.015_60)] mt-1">单位：十亿美元（USD Billion）</p>
                </div>
                <div className="flex items-center gap-4 text-xs font-sans-cn">
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-[oklch(0.32_0.09_155)]" />
                    <span className="text-[oklch(0.52_0.015_60)]">历史数据</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-[oklch(0.72_0.12_75)]" />
                    <span className="text-[oklch(0.52_0.015_60)]">预测数据</span>
                  </div>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={globalMarketData} margin={{ top: 5, right: 5, bottom: 5, left: 0 }}>
                  <defs>
                    <linearGradient id="colorHistorical" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="oklch(0.32 0.09 155)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="oklch(0.32 0.09 155)" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorForecast" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="oklch(0.72 0.12 75)" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="oklch(0.72 0.12 75)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.92 0.004 90)" />
                  <XAxis
                    dataKey="year"
                    tick={{ fontSize: 11, fontFamily: "Space Grotesk", fill: "oklch(0.52 0.015 60)" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fontFamily: "Space Grotesk", fill: "oklch(0.52 0.015 60)" }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => `$${v}B`}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="oklch(0.32 0.09 155)"
                    strokeWidth={2.5}
                    fill="url(#colorHistorical)"
                    dot={(props: any) => {
                      const { cx, cy, payload } = props;
                      if (payload.forecast) return <circle key={`dot-${cx}`} cx={cx} cy={cy} r={4} fill="oklch(0.72 0.12 75)" stroke="white" strokeWidth={2} />;
                      return <circle key={`dot-${cx}`} cx={cx} cy={cy} r={4} fill="oklch(0.32 0.09 155)" stroke="white" strokeWidth={2} />;
                    }}
                  />
                </AreaChart>
              </ResponsiveContainer>
              <p className="font-sans-cn text-xs text-[oklch(0.62_0.015_60)] mt-3 text-center">
                数据来源：Fortune Business Insights, Market Research Future, GMInsights（2025-2026）
              </p>
            </div>
          </div>

          {/* Right: Key stats + regional */}
          <div className={`lg:col-span-2 flex flex-col gap-6 transition-all duration-700 delay-200 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            {/* Big stat */}
            <div className="bg-[oklch(0.32_0.09_155)] rounded-2xl p-6 text-white">
              <div className="font-data text-xs tracking-widest uppercase text-white/60 mb-2">CAGR 2025–2034</div>
              <div className="font-display text-6xl font-bold text-[oklch(0.72_0.12_75)]">14.9%</div>
              <div className="font-serif-cn text-sm text-white/80 mt-2 leading-relaxed">
                全球智能纺织品市场预测期复合年增长率，医疗保健领域占据最大终端市场份额（35.48%）
              </div>
            </div>

            {/* Regional breakdown */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-[oklch(0.88_0.015_90)] flex-1">
              <h4 className="font-display text-base font-semibold text-[oklch(0.22_0.01_60)] mb-4">2025年区域市场份额</h4>
              <div className="space-y-3">
                {regionalData.map((r) => (
                  <div key={r.region}>
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-sans-cn text-sm text-[oklch(0.35_0.01_60)]">{r.region}</span>
                      <span className="font-data text-sm font-bold" style={{ color: r.color }}>{r.share}%</span>
                    </div>
                    <div className="h-1.5 bg-[oklch(0.94_0.015_90)] rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-1000"
                        style={{
                          width: inView ? `${r.share}%` : "0%",
                          backgroundColor: r.color,
                          transitionDelay: "400ms",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <p className="font-sans-cn text-xs text-[oklch(0.62_0.015_60)] mt-4">
                亚太地区以28%份额位居第三，中国是核心增长引擎
              </p>
            </div>
          </div>
        </div>

        {/* Key drivers */}
        <div className={`transition-all duration-700 delay-300 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <h3 className="font-display text-2xl font-semibold text-[oklch(0.22_0.01_60)] mb-8">核心增长驱动因素</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {keyDrivers.map((driver, i) => (
              <div
                key={driver.title}
                className="group bg-white rounded-xl p-6 border border-[oklch(0.88_0.015_90)] hover:border-[oklch(0.32_0.09_155)] hover:shadow-md transition-all duration-300"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="text-3xl mb-4">{driver.icon}</div>
                <h4 className="font-display text-base font-semibold text-[oklch(0.22_0.01_60)] mb-2 group-hover:text-[oklch(0.32_0.09_155)] transition-colors">
                  {driver.title}
                </h4>
                <p className="font-sans-cn text-sm text-[oklch(0.52_0.015_60)] leading-relaxed">{driver.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
