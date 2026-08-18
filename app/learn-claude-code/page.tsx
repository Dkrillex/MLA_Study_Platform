import type { Metadata } from "next";
import Link from "next/link";
import { ClaudeDownloadButton } from "@/components/ClaudeDownload";
import { DisplayTitle, SectionBadge } from "@/components/PageBits";
import { CLAUDE_COLUMNS } from "@/lib/claude-code";

export const metadata: Metadata = {
  title: "学习 Claude Code | Claude Code源码学习专题",
  description:
    "Claude Code源码学习专题首页，系统整理 Claude Code 使用教程、源码架构、核心机制、Tools 工具组、扩展能力与深入研究文章，适合按目录路径系统学习。",
};

function ClaudeMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <path
        d="M895.914667 467.157333H1024v132.352h-128v129.194667h-63.445333V853.333333H768v-124.629333h-63.445333V853.333333H640v-124.629333H384V853.333333H319.488v-124.629333H256V853.333333H191.445333v-124.629333H128V599.466667H0v-132.266667h128V213.333333h767.914667v253.824zM256 467.157333h63.488V345.685333H256v121.472z m448.426667 0H768V345.685333h-63.573333v121.472z"
        fill="currentColor"
      />
    </svg>
  );
}

const STATS = [
  ["1900+", "SOURCE FILES"],
  ["50+", "TOOLS"],
  ["95+", "COMMANDS"],
  ["8", "HIDDEN FEATURES"],
] as const;

export default function LearnClaudeCodePage() {
  return (
    <div>
      <section className="relative overflow-hidden px-6 pb-12 pt-10" style={{ background: "#6BB3E8", borderBottom: "3px solid #1C1C1C" }}>
        <div className="pointer-events-none absolute -right-8 -top-8 opacity-10">
          <ClaudeMark className="h-64 w-64 text-[#1C1C1C]" />
        </div>
        <div className="relative mx-auto max-w-7xl">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="mb-3">
                <ClaudeMark className="h-10 w-10 text-[#1C1C1C]" />
              </div>
              <h1 className="text-4xl font-black text-[#1C1C1C] sm:text-5xl" style={{ fontFamily: "AlimamaShuHeiTi, sans-serif" }}>
                深入学习
                <span className="ml-2 inline-block rounded-xl border-2 border-[#1C1C1C] bg-[#1C1C1C] px-3 py-1 text-[#7DD3FC]">
                  Claude Code 源码
                </span>
              </h1>
              <p className="mt-3 max-w-2xl text-base font-semibold text-[#1C1C1C]/60">
                从一次键盘按下到渲染响应，Agent 循环、50+ 工具、多智能体编排与隐藏功能，直接从源码中映射出来。
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              {STATS.map(([n, l]) => (
                <div key={l} className="rounded-2xl border-2 border-[#1C1C1C] bg-white px-5 py-3 text-center shadow-[3px_3px_0_#1C1C1C]">
                  <div className="text-2xl font-black text-[#1C1C1C]" style={{ fontFamily: "AlimamaShuHeiTi, sans-serif" }}>
                    {n}
                  </div>
                  <div className="text-[10px] font-bold tracking-widest text-[#1C1C1C]/50">{l}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/learn-claude-code/simulator"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#1C1C1C] bg-[#1C1C1C] px-6 py-2.5 text-sm font-black text-white shadow-[3px_3px_0_rgba(0,0,0,0.25)] transition-all hover:bg-[#333]"
            >
              Claude Code 模拟器 ↓
            </Link>
            <ClaudeDownloadButton />
          </div>
        </div>
      </section>

      <section className="px-6 py-12" style={{ background: "#D4E6F2" }}>
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex items-center gap-4">
            <SectionBadge>全部章节</SectionBadge>
            <DisplayTitle className="text-2xl font-black text-[#1C1C1C]">Claude Code 学习目录</DisplayTitle>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {CLAUDE_COLUMNS.map((col, ci) => (
              <div key={ci} className="space-y-6">
                {col.map((group) => (
                  <section
                    key={group.id}
                    id={group.id}
                    className="overflow-hidden rounded-2xl border-2 border-[#1C1C1C] bg-white shadow-[3px_3px_0_#1C1C1C]"
                  >
                    <header className="flex items-center justify-between border-b-2 border-[#1C1C1C] px-5 py-3" style={{ background: "#1C1C1C" }}>
                      <div className="flex items-center gap-2">
                        <ClaudeMark className="h-4 w-4 shrink-0 text-[#7DD3FC]" />
                        <h3 className="text-sm font-black text-white" style={{ fontFamily: "AlimamaShuHeiTi, sans-serif" }}>
                          {group.title}
                        </h3>
                      </div>
                      <span className="rounded-full border border-[#7DD3FC]/50 px-2 py-0.5 text-xs font-bold text-[#7DD3FC]">
                        {group.items.length} 篇
                      </span>
                    </header>
                    <div>
                      {group.items.map((item, i) => (
                        <Link
                          key={item.slug}
                          href={`/learn-claude-code/tutorials/${item.slug}`}
                          className={`group flex items-center gap-3 px-5 py-2.5 transition-colors hover:bg-[#7DD3FC]/15 ${
                            i !== group.items.length - 1 ? "border-b border-[#1C1C1C]/8" : ""
                          }`}
                        >
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#1C1C1C]/25 transition-colors group-hover:bg-[#7DD3FC]" />
                          <span className="flex-1 truncate text-sm text-[#1C1C1C]">{item.title}</span>
                          <span className="shrink-0 text-xs text-[#1C1C1C]/35">{item.views} 阅读</span>
                        </Link>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
