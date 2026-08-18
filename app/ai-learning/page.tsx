import Link from "next/link";
import { DisplayTitle, SectionBadge } from "@/components/PageBits";

const COURSES = [
  {
    href: "/ai-llm",
    cover: "/images/ai-llm-cover.png",
    bg: "#C9B8FF",
    free: true,
    tags: ["大模型原理", "交互可视化"],
    no: "01",
    title: "AI大模型学习：从向量到Transformer",
    desc: "不堆公式、不背术语，每节课从一个具体问题出发，带你亲手「逼出」向量、神经网络与注意力机制，配大量可交互动画。学完真正看懂 ChatGPT 底层原理，读论文、调参、面试都更有底气。",
    foot: "图文并茂·适合想学习AI底层原理的朋友",
  },
  {
    href: "/learn-claude-code",
    cover: "/images/claude-code-cover.png",
    bg: "#86EFAC",
    free: true,
    tags: ["源码精读"],
    no: "02",
    title: "AI智能体学习：Claude Code 教程",
    desc: "从日常用法到源码架构层层拆解，讲清 Tools、MCP、LSP、Agent 与提示词工程背后的设计取舍。学完不仅能把 Claude Code 用到极致，更能照着思路打造属于自己的 AI 编程智能体。",
    foot: "涵盖ClaudeCode基础使用和背后工作原理拆解",
  },
  {
    href: "/ai-programming",
    cover: "/images/ai-programming-interactive-cover.png",
    bg: "#FDBA74",
    free: true,
    tags: ["闯关互动"],
    no: "03",
    title: "AI编程基础知识：互动模式",
    desc: "把计算机、网络、Web、数据库与 AI 核心知识做成闯关游戏，零基础也能边玩边学、即时反馈。学完补齐 AI 编程必备的底层认知，和 AI 协作时知其然更知其所以然。",
    foot: "一步步带着你学习AI编程所需基础技术知识",
  },
  {
    href: "/ai-programming/tutorials",
    cover: "/images/ai-programming-article-cover.png",
    bg: "#7DD3FC",
    free: true,
    tags: ["图文阅读"],
    no: "04",
    title: "AI编程基础知识：图文模式",
    desc: "同一套知识体系的图文精排版，章节清晰、随查随看，适合系统通读与反复回顾。学完建立完整的 AI 编程知识框架，需要时能快速定位、即查即用。",
    foot: "系统性图文教程，巩固加深理解",
  },
  {
    href: "/knowledge-planet",
    cover: "/images/course4-poster-placeholder.png",
    bg: "#7DD3FC",
    free: false,
    tags: ["实战项目"],
    no: "05",
    title: "AI智能体学习：代码分析智能体开发",
    desc: "手把手带你用 AI 开发一个代码全景图智能体，输入 GitHub 链接即可自动梳理调用链、绘制架构图。零代码也能上手，学完产出一个可展示的实战作品，吃透智能体开发全流程。",
    foot: "星球专属 · 实战开发项目",
  },
  {
    href: "/knowledge-planet",
    cover: "/images/course5-ai-video-agent.png",
    bg: "#F9A8D4",
    free: false,
    tags: ["实战项目"],
    no: "06",
    title: "AI智能体学习：AI视频制作智能体开发",
    desc: "从零打造一款 AI 视频生产智能体，一句提示词自动完成脚本、分镜、画面、旁白到导出。学完掌握多模态 AI 编排，能把知识内容批量做成视频，开辟内容创作与变现新路子。",
    foot: "星球专属 · 实战开发项目",
  },
] as const;

function ArrowIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className="h-4 w-4">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

export default function AiLearningPage() {
  return (
    <div>
      <section className="px-6 pb-10 pt-10" style={{ background: "#6BB3E8", borderBottom: "3px solid #1C1C1C" }}>
        <div className="mx-auto max-w-7xl">
          <div className="mb-3 flex flex-wrap gap-2">
            {["AI 编程", "Claude Code", "持续更新"].map((t) => (
              <span
                key={t}
                className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#1C1C1C] px-3 py-1 text-xs font-bold text-[#1C1C1C]"
                style={{ background: "white", boxShadow: "2px 2px 0 #1C1C1C" }}
              >
                {t}
              </span>
            ))}
          </div>
          <DisplayTitle as="h1" className="text-4xl font-black text-[#1C1C1C] sm:text-5xl">
            适合新手的AI学习教程
          </DisplayTitle>
          <p className="mt-3 max-w-2xl text-base font-semibold text-[#1C1C1C]/60">
            涵盖AI大模型学习、AI智能体、AI编程等多方面教程，选择你感兴趣的教程开始学习吧。
          </p>
        </div>
      </section>
      <section className="px-4 py-12 sm:px-6" style={{ background: "#E8F2F8" }}>
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex items-center gap-4">
            <SectionBadge>全部教程</SectionBadge>
            <DisplayTitle className="text-2xl font-black text-[#1C1C1C]">选择感兴趣的教程学习</DisplayTitle>
          </div>
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
            {COURSES.map((c) => (
              <Link
                key={c.no}
                href={c.href}
                className="group flex flex-col overflow-hidden rounded-3xl border-2 border-[#1C1C1C] bg-white shadow-[4px_4px_0_#1C1C1C] transition-all hover:-translate-x-[3px] hover:-translate-y-[3px] hover:shadow-[8px_8px_0_#1C1C1C]"
              >
                <div className="relative h-60 overflow-hidden border-b-2 border-[#1C1C1C]" style={{ background: c.bg }}>
                  <img
                    src={c.cover}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-4 p-7 md:p-8">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      {c.free ? (
                        <span className="inline-flex items-center gap-1 rounded-full border-2 border-[#1C1C1C] bg-emerald-300 px-2.5 py-0.5 text-[11px] font-black text-[#1C1C1C] shadow-[1.5px_1.5px_0_#1C1C1C]">
                          免费
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full border-2 border-[#1C1C1C] bg-[#1C1C1C] px-2.5 py-0.5 text-[11px] font-black text-[#7DD3FC] shadow-[1.5px_1.5px_0_rgba(0,0,0,0.25)]">
                          星球专属
                        </span>
                      )}
                      {c.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center rounded-full border border-[#1C1C1C]/20 bg-[#E8F2F8] px-2.5 py-0.5 text-[11px] font-bold text-[#1C1C1C]/65"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span
                      className="shrink-0 text-4xl font-black leading-none text-[#1C1C1C]/20"
                      style={{ fontFamily: "AlimamaShuHeiTi, sans-serif" }}
                    >
                      {c.no}
                    </span>
                  </div>
                  <h3
                    className="text-2xl font-black leading-snug text-[#1C1C1C] md:text-[26px]"
                    style={{ fontFamily: "AlimamaShuHeiTi, sans-serif" }}
                  >
                    {c.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#1C1C1C]/65">{c.desc}</p>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-[#1C1C1C]/10 pt-4">
                    <span className="text-xs font-bold text-[#1C1C1C]/40">{c.foot}</span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#1C1C1C] bg-[#7DD3FC] px-4 py-1.5 text-sm font-black text-[#1C1C1C] shadow-[2px_2px_0_#1C1C1C] transition-transform group-hover:translate-x-1">
                      开始学习
                      <ArrowIcon />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
            <div className="flex flex-col items-center justify-center gap-3 rounded-3xl border-2 border-dashed border-[#1C1C1C]/30 bg-[#7DD3FC]/10 px-6 py-9 text-center sm:flex-row sm:gap-4 sm:text-left md:col-span-2">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border-2 border-dashed border-[#1C1C1C]/30">
                <span className="text-lg text-[#1C1C1C]/40">↗</span>
              </div>
              <div>
                <p className="text-base font-black text-[#1C1C1C]/55" style={{ fontFamily: "AlimamaShuHeiTi, sans-serif" }}>
                  更多教程正在路上
                </p>
                <p className="mt-1 text-xs font-semibold text-[#1C1C1C]/40">新的学习路径即将上线，敬请期待</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
