/**
 * ValueChain - Industry chain visualization and core technologies
 * Design: Dark forest green bg section, horizontal flow diagram
 * Colors: Forest green bg, ivory text, gold accents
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

const chainNodes = [
  {
    stage: "上游",
    label: "核心材料与元器件",
    items: ["导电纤维与纱线", "碳纳米管 / 银纳米线", "MEMS传感器", "柔性电池", "微控制器"],
    color: "oklch(0.72 0.12 75)",
  },
  {
    stage: "中游",
    label: "制造与集成",
    items: ["纺纱织造集成技术", "涂层与印花电子", "传感器封装测试", "柔性电路板制造", "系统集成与调试"],
    color: "oklch(0.55 0.10 75)",
  },
  {
    stage: "下游",
    label: "终端应用",
    items: ["医疗健康监测", "运动健身优化", "工业安全防护", "军事与国防", "智能家居"],
    color: "oklch(0.42 0.08 155)",
  },
];

const coreTechs = [
  {
    number: "01",
    title: "柔性传感技术",
    desc: "利用织物传感器监测人体生理信号（心率、肌电、皮肤电阻）及运动状态（压力、拉伸、弯曲）。核心材料包括碳纳米管纤维、导电聚合物和金属纳米线复合材料。",
    tags: ["压阻传感", "电容传感", "压电传感"],
  },
  {
    number: "02",
    title: "能量收集技术",
    desc: "将人体动能（摩擦纳米发电机）或体表热能（热电纺织品）转化为电能，延长设备续航。东华大学研发的热电织物在25℃温差下可产生6.13 W/m²的功率密度。",
    tags: ["热电转换", "摩擦发电", "压电发电"],
  },
  {
    number: "03",
    title: "无缝集成技术",
    desc: "在不影响穿着舒适度、透气性和耐洗性的前提下，将电子元件与传统纺织品有机结合。包括刺绣电子、编织集成、涂层印刷等多种工艺路线。",
    tags: ["刺绣电子", "编织集成", "涂层印刷"],
  },
  {
    number: "04",
    title: "无线通信技术",
    desc: "通过蓝牙、NFC、LoRa等无线协议将采集数据实时传输至移动设备或云端，实现远程健康管理与数据分析。",
    tags: ["蓝牙BLE", "NFC", "LoRa"],
  },
];

export default function ValueChain() {
  const { ref, inView } = useInView();

  return (
    <section id="value-chain" className="py-24 bg-[oklch(0.94_0.015_90)]" ref={ref}>
      <div className="container">
        {/* Section header */}
        <div className={`mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-px bg-[oklch(0.72_0.12_75)]" />
            <span className="font-data text-xs tracking-[0.2em] uppercase text-[oklch(0.72_0.12_75)]">Section 02</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[oklch(0.22_0.01_60)] mb-4">
            产业链与核心技术
          </h2>
          <p className="font-serif-cn text-lg text-[oklch(0.42_0.01_60)] max-w-2xl leading-relaxed">
            智能传感织物产业链涵盖材料研发、器件制造到终端应用的完整生态，中国在中下游环节具备显著优势。
          </p>
        </div>

        {/* Value chain flow */}
        <div className={`mb-20 transition-all duration-700 delay-100 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="grid md:grid-cols-3 gap-0 relative">
            {/* Connector line */}
            <div className="hidden md:block absolute top-1/2 left-1/3 right-1/3 h-0.5 bg-gradient-to-r from-[oklch(0.72_0.12_75)] to-[oklch(0.42_0.08_155)] -translate-y-1/2 z-0" />
            
            {chainNodes.map((node, i) => (
              <div
                key={node.stage}
                className={`relative z-10 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: `${200 + i * 150}ms` }}
              >
                <div className={`mx-2 rounded-2xl overflow-hidden shadow-sm ${i === 1 ? "md:-mt-4 md:mb-4" : ""}`}>
                  {/* Header */}
                  <div
                    className="p-5 text-white"
                    style={{ backgroundColor: node.color }}
                  >
                    <div className="font-data text-xs tracking-widest uppercase opacity-70 mb-1">{node.stage}</div>
                    <div className="font-display text-lg font-semibold">{node.label}</div>
                  </div>
                  {/* Items */}
                  <div className="bg-white p-5">
                    <ul className="space-y-2">
                      {node.items.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: node.color }} />
                          <span className="font-sans-cn text-sm text-[oklch(0.35_0.01_60)]">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                {/* Arrow between cards */}
                {i < chainNodes.length - 1 && (
                  <div className="md:hidden flex justify-center my-3">
                    <svg className="w-5 h-5 text-[oklch(0.72_0.12_75)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Core technologies */}
        <div className={`transition-all duration-700 delay-400 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <h3 className="font-display text-2xl font-semibold text-[oklch(0.22_0.01_60)] mb-8">四大核心技术路线</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {coreTechs.map((tech, i) => (
              <div
                key={tech.number}
                className="bg-white rounded-xl p-6 border border-[oklch(0.88_0.015_90)] hover:shadow-md transition-all duration-300 group"
                style={{ transitionDelay: `${500 + i * 80}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className="font-data text-4xl font-bold text-[oklch(0.88_0.015_90)] group-hover:text-[oklch(0.72_0.12_75)] transition-colors leading-none flex-shrink-0">
                    {tech.number}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-display text-lg font-semibold text-[oklch(0.22_0.01_60)] mb-2">{tech.title}</h4>
                    <p className="font-sans-cn text-sm text-[oklch(0.52_0.015_60)] leading-relaxed mb-4">{tech.desc}</p>
                    <div className="flex flex-wrap gap-2">
                      {tech.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-data text-xs px-2.5 py-1 rounded-full bg-[oklch(0.94_0.015_90)] text-[oklch(0.32_0.09_155)] border border-[oklch(0.88_0.015_90)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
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
