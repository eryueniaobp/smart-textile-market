/**
 * Footer - Report footer with sources and disclaimer
 * Design: Dark forest green footer, clean typography
 */

export default function Footer() {
  const sources = [
    "Fortune Business Insights - Smart Textiles Market Report 2025",
    "Market Research Future - Smart Fabric Market 2023-2032",
    "GMInsights - Smart Textiles with Integrated Electronics Market 2024",
    "Mordor Intelligence - Smart Fabrics Market 2025-2030",
    "中国棉纺织行业协会 - 智能可穿戴纺织品的应用（2026）",
    "前瞻产业研究院 - 中国智能传感器市场全景图谱（2025）",
    "纺织导报 - 智能材料及智能纺织品发展现状",
  ];

  return (
    <footer className="bg-[oklch(0.18_0.06_155)] text-white py-16">
      <div className="container">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-sm bg-[oklch(0.72_0.12_75)] flex items-center justify-center">
                <span className="font-display font-bold text-[oklch(0.22_0.01_60)] text-sm">织</span>
              </div>
              <div>
                <div className="font-display font-bold text-sm text-white">智能传感织物</div>
                <div className="font-data text-xs text-white/50">市场深度洞察 2026</div>
              </div>
            </div>
            <p className="font-sans-cn text-sm text-white/60 leading-relaxed">
              本报告基于公开市场数据与学术研究成果，对中国智能传感织物市场进行系统性梳理与分析，旨在为行业参与者提供参考。
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-display text-sm font-semibold text-[oklch(0.72_0.12_75)] mb-4 tracking-wide uppercase">报告目录</h4>
            <ul className="space-y-2">
              {[
                { label: "市场概况与规模", href: "#overview" },
                { label: "产业链与核心技术", href: "#value-chain" },
                { label: "主要应用场景", href: "#applications" },
                { label: "竞争格局", href: "#players" },
                { label: "政策环境与未来展望", href: "#outlook" },
              ].map((item) => (
                <li key={item.href}>
                  <button
                    onClick={() => {
                      const el = document.querySelector(item.href);
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="font-sans-cn text-sm text-white/60 hover:text-[oklch(0.72_0.12_75)] transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Key data */}
          <div>
            <h4 className="font-display text-sm font-semibold text-[oklch(0.72_0.12_75)] mb-4 tracking-wide uppercase">核心数据</h4>
            <div className="space-y-3">
              {[
                { label: "2025全球市场规模", value: "$24.3亿" },
                { label: "2034全球市场预测", value: "$84.8亿" },
                { label: "预测期CAGR", value: "14.9%" },
                { label: "医疗市场占比", value: "35.48%" },
                { label: "亚太区市场份额", value: "28%" },
              ].map((d) => (
                <div key={d.label} className="flex justify-between items-center">
                  <span className="font-sans-cn text-xs text-white/50">{d.label}</span>
                  <span className="font-data text-sm font-bold text-white">{d.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sources */}
        <div className="border-t border-white/10 pt-8 mb-8">
          <h4 className="font-display text-xs font-semibold text-white/40 mb-3 tracking-widest uppercase">数据来源</h4>
          <div className="grid sm:grid-cols-2 gap-1">
            {sources.map((source, i) => (
              <div key={i} className="flex items-start gap-2">
                <span className="font-data text-xs text-white/30 flex-shrink-0">[{i + 1}]</span>
                <span className="font-sans-cn text-xs text-white/40 leading-relaxed">{source}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <p className="font-sans-cn text-xs text-white/30">
            © 2026 智能传感织物市场深度洞察报告 · 由 Manus AI 生成 · 仅供参考，不构成投资建议
          </p>
          <div className="font-data text-xs text-white/30">
            数据截至 2026年3月
          </div>
        </div>
      </div>
    </footer>
  );
}
