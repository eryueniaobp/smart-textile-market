/**
 * Applications - Use case showcase with image and details
 * Design: Full-width dark section, tabbed content with fabric image
 * Colors: Forest green bg, ivory text, gold accents
 */

import { useState, useEffect, useRef } from "react";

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

const applications = [
  {
    id: "healthcare",
    icon: "🏥",
    title: "医疗健康监测",
    subtitle: "Health Monitoring",
    description:
      "智能可穿戴纺织品通过集成生物传感器和无线通信技术，实时监测用户的心率、血压、血糖、呼吸等生理指标，帮助实现远程健康管理、慢性病监控和早期疾病预警。",
    cases: [
      {
        name: "Siren Care 智能袜子",
        detail: "通过将微型温度传感器无缝编织入织物中，实时监测糖尿病患者足部6个关键区域的温度变化，溃疡检测准确率提升87%，有效降低截肢风险。",
      },
      {
        name: "青岛大学防褥疮坐垫",
        detail: "田明伟教授团队研发的坐起站立监测纺织品，实时监测人体臀部与椅面之间的压力分布，具备可视化数据显示功能，有效预防褥疮。",
      },
      {
        name: "心率监测智能服装",
        detail: "通过柔性织物电极采集心电信号，结合蓝牙传输至手机APP，适用于老年人日常健康管理与慢性心脏病患者的远程监护。",
      },
    ],
    stats: [{ label: "市场份额", value: "35.48%" }, { label: "预测增长率", value: "最高" }],
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&q=80",
  },
  {
    id: "sports",
    icon: "🏃",
    title: "运动健身优化",
    subtitle: "Sports & Fitness",
    description:
      "通过嵌入加速度计、陀螺仪和压力传感器，智能可穿戴运动服饰可捕捉用户动作姿态、肌肉活动及运动强度，结合AI算法提供实时反馈，优化训练方案并预防运动损伤。",
    cases: [
      {
        name: "东华大学热电纺织品",
        detail: "张坤教授团队研发的热电织物，在34℃环境温度时可实现11.8℃的人体体表制冷，制冷功率553.7 W/m²，适合马拉松运动员在高温环境使用。",
      },
      {
        name: "Nike Adapt BB 2.0 智能鞋",
        detail: "通过压力传感器与Fit Adapt自动系带系统深度整合，动态调整鞋带松紧度，在篮球比赛中提供定制化包裹性，可通过App一键切换模式。",
      },
      {
        name: "智能运动文胸",
        detail: "内置心率监测带和呼吸传感器，实时追踪运动强度与恢复状态，为女性运动员提供精准的训练数据支持。",
      },
    ],
    stats: [{ label: "运动市场占比", value: "~25%" }, { label: "CAGR", value: "16.6%" }],
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80",
  },
  {
    id: "industrial",
    icon: "🏭",
    title: "工业安全防护",
    subtitle: "Industrial Safety",
    description:
      "集成环境传感器（气体检测、辐射监测）和抗冲击材料的智能防护服，可实时反馈危险信号并启动应急机制，保障消防员、矿工等高风险职业人员安全。",
    cases: [
      {
        name: "大连启新智能工装",
        detail: "将大数据、云计算和AI与纺织品结合，开发出工业用智能身份识别工装，可对有毒有害气体进行实时监测，出现危险时迅速语音报警，并具备定位功能。",
      },
      {
        name: "消防员智能防护服",
        detail: "集成温度传感器、有毒气体探测器和生命体征监测模块，实时向指挥中心传输消防员的位置与健康状态，提升紧急救援响应效率。",
      },
      {
        name: "矿工智能安全帽与工服",
        detail: "通过嵌入式传感器监测瓦斯浓度、温湿度及矿工生理状态，与矿井安全系统联动，实现危险预警与紧急疏散指引。",
      },
    ],
    stats: [{ label: "军事市场规模(2024)", value: "$4.13亿" }, { label: "预测CAGR", value: "~26%" }],
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80",
  },
];

export default function Applications() {
  const [activeTab, setActiveTab] = useState("healthcare");
  const { ref, inView } = useInView();
  const active = applications.find((a) => a.id === activeTab)!;

  return (
    <section id="applications" className="py-24 bg-[oklch(0.22_0.07_155)]" ref={ref}>
      <div className="container">
        {/* Section header */}
        <div className={`mb-12 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-px bg-[oklch(0.72_0.12_75)]" />
            <span className="font-data text-xs tracking-[0.2em] uppercase text-[oklch(0.72_0.12_75)]">Section 03</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            主要应用场景
          </h2>
          <p className="font-serif-cn text-lg text-white/70 max-w-2xl leading-relaxed">
            从医疗健康到工业安全，智能传感织物正在多个垂直领域实现商业化落地，创造可量化的社会与经济价值。
          </p>
        </div>

        {/* Tab navigation */}
        <div className={`flex flex-wrap gap-3 mb-10 transition-all duration-700 delay-100 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          {applications.map((app) => (
            <button
              key={app.id}
              onClick={() => setActiveTab(app.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-sans-cn text-sm font-medium transition-all duration-300 ${
                activeTab === app.id
                  ? "bg-[oklch(0.72_0.12_75)] text-[oklch(0.22_0.01_60)]"
                  : "bg-white/10 text-white/70 hover:bg-white/20 hover:text-white"
              }`}
            >
              <span>{app.icon}</span>
              <span>{app.title}</span>
            </button>
          ))}
        </div>

        {/* Active content */}
        <div
          key={activeTab}
          className={`grid lg:grid-cols-2 gap-10 transition-all duration-500 ${inView ? "opacity-100" : "opacity-0"}`}
        >
          {/* Left: details */}
          <div className="flex flex-col gap-6">
            <div>
              <div className="font-data text-xs tracking-widest uppercase text-[oklch(0.72_0.12_75)] mb-2">{active.subtitle}</div>
              <h3 className="font-display text-3xl font-bold text-white mb-4">{active.title}</h3>
              <p className="font-serif-cn text-base text-white/75 leading-relaxed">{active.description}</p>
            </div>

            {/* Stats */}
            <div className="flex gap-6">
              {active.stats.map((s) => (
                <div key={s.label} className="border-l-2 border-[oklch(0.72_0.12_75)] pl-4">
                  <div className="font-data text-2xl font-bold text-[oklch(0.72_0.12_75)]">{s.value}</div>
                  <div className="font-sans-cn text-xs text-white/50 mt-1">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Cases */}
            <div className="space-y-4">
              <h4 className="font-display text-base font-semibold text-white/90">典型案例</h4>
              {active.cases.map((c, i) => (
                <div key={c.name} className="bg-white/8 rounded-xl p-4 border border-white/10">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-[oklch(0.72_0.12_75)] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="font-data text-xs font-bold text-[oklch(0.22_0.01_60)]">{i + 1}</span>
                    </div>
                    <div>
                      <div className="font-display text-sm font-semibold text-white mb-1">{c.name}</div>
                      <p className="font-sans-cn text-xs text-white/60 leading-relaxed">{c.detail}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: image */}
          <div className="relative rounded-2xl overflow-hidden">
            <img
              src={active.image}
              alt={active.title}
              className="w-full h-full object-cover min-h-[400px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.22_0.07_155)]/60 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <div className="text-4xl mb-2">{active.icon}</div>
              <div className="font-display text-xl font-bold text-white">{active.title}</div>
              <div className="font-data text-sm text-[oklch(0.72_0.12_75)] mt-1">{active.subtitle}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
