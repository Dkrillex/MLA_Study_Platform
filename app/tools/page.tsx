import Link from "next/link";
import { DisplayTitle } from "@/components/PageBits";

const TOOLS = [
  {
    href: "/easytshark",
    external: false,
    badge: "原创开发",
    badgeAccent: true,
    logo: "/images/easytshark-logo-placeholder.png",
    title: "EasyTshark",
    desc: "基于 Wireshark 内核的桌面抓包分析工具，提供会话流分析、进程关联与交互时序图，让网络分析更直观易用。",
  },
  {
    href: "https://panorama.xuanyuancode.com/",
    external: true,
    badge: "原创开发",
    badgeAccent: true,
    logo: "/images/code-panorama-icon.svg",
    title: "代码全景图",
    desc: "输入项目代码或仓库地址，快速生成代码结构全景图，更高效理解项目全貌。",
  },
  {
    href: "https://svganimate.ai",
    external: true,
    badge: "原创开发",
    badgeAccent: true,
    logo: "/images/svganimate-logo.png",
    title: "SVG AI动画工作室",
    desc: "专业的 SVG 动画创作平台，轻松制作精美的矢量动画与交互效果。",
  },
  {
    href: "https://www.bejson.com/ui/compress_img/",
    external: true,
    badge: "精选工具",
    badgeAccent: false,
    logo: "/images/bejson.png",
    title: "图片在线压缩",
    desc: "在线压缩图片，轻松缩小图片存储大小。",
  },
  {
    href: "/tools/json-format",
    external: false,
    badge: "原创开发",
    badgeAccent: true,
    logo: "/images/json-format-icon.svg",
    title: "JSON在线格式化",
    desc: "左侧输入 JSON，右侧实时格式化展示，支持树形展开收起与语法高亮。",
  },
] as const;

export default function ToolsPage() {
  return (
    <div>
      <section className="px-6 pb-10 pt-10" style={{ background: "#6BB3E8", borderBottom: "3px solid #1C1C1C" }}>
        <div className="mx-auto max-w-7xl">
          <div className="mb-2">
            <span className="rounded-full border-2 border-[#1C1C1C] bg-white px-4 py-1.5 text-xs font-black text-[#1C1C1C]">
              发现工具
            </span>
          </div>
          <DisplayTitle as="h1" className="text-4xl font-black text-[#1C1C1C] sm:text-5xl">
            实用工具与精选产品
          </DisplayTitle>
          <p className="mt-3 max-w-xl text-base font-semibold text-[#1C1C1C]/60">
            精心挑选并自研的工具集，提升你的学习效率与开发体验。
          </p>
        </div>
      </section>
      <section className="px-6 py-12" style={{ background: "#D4E6F2" }}>
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {TOOLS.map((tool) => {
              const card = (
                <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border-2 border-[#1C1C1C] bg-white shadow-[4px_4px_0_#1C1C1C] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#1C1C1C]">
                  <div className="absolute left-4 top-4">
                    <span
                      className={`rounded-full border-2 border-[#1C1C1C] px-2.5 py-0.5 text-[10px] font-black ${
                        tool.badgeAccent ? "bg-[#7DD3FC] text-[#1C1C1C]" : "bg-white text-[#1C1C1C]/60"
                      }`}
                    >
                      {tool.badge}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col gap-3 p-6 pt-12">
                    <div className="h-12 w-12 overflow-hidden rounded-xl border-2 border-[#1C1C1C] bg-[#E8F2F8] p-1.5">
                      <img src={tool.logo} alt={`${tool.title} logo`} className="h-full w-full object-contain" />
                    </div>
                    <h3
                      className="text-lg font-black text-[#1C1C1C]"
                      style={{ fontFamily: "AlimamaShuHeiTi, sans-serif" }}
                    >
                      {tool.title}
                    </h3>
                    <p className="flex-1 text-sm leading-relaxed text-[#1C1C1C]/60">{tool.desc}</p>
                  </div>
                  <div className="flex items-center justify-between border-t-2 border-[#1C1C1C] px-6 py-3" style={{ background: "#1C1C1C" }}>
                    <span className="text-xs font-bold text-white/70">立即使用</span>
                    <span className="text-sm font-black text-[#7DD3FC]">→</span>
                  </div>
                </div>
              );
              return tool.external ? (
                <a key={tool.title} href={tool.href} target="_blank" rel="noreferrer" className="block" aria-label={`工具：${tool.title}`}>
                  {card}
                </a>
              ) : (
                <Link key={tool.title} href={tool.href} className="block" aria-label={`工具：${tool.title}`}>
                  {card}
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
