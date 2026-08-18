import { DisplayTitle, SectionBadge } from "@/components/PageBits";

const FEATURES = [
  {
    title: "HTML 视频创作",
    desc: "AI 自动生成多场景 HTML/CSS/JS 动画项目，支持分镜拆分、场景衔接与自然语言微调，直接录制导出为 MP4 视频。",
    tags: ["多场景分镜", "AI 自动衔接", "MP4 录制导出"],
  },
  {
    title: "分镜脚本模式",
    desc: "输入主题后 AI 自动拆解分镜，每个场景独立生成画面与旁白，串联成完整视频，适合讲解类、知识类内容创作。",
    tags: ["自动分镜", "旁白配音", "场景编辑"],
  },
  {
    title: "AI 配音",
    desc: "内置 TTS 语音合成，支持中英文多种声线（男/女声），字幕与语音自动同步，一键为视频加上专业解说。",
    tags: ["中英文语音", "字幕同步", "声线选择"],
  },
  {
    title: "提示词到动画",
    desc: "一句话描述对象、动作和风格，即刻生成高精度 SVG 矢量动画，支持实时预览与反复迭代。",
    tags: ["SVG 动画", "实时预览", "多风格"],
  },
  {
    title: "多格式导出",
    desc: "支持导出 SVG、GIF、MP4 和完整 HTML 项目包，最高支持 4K 分辨率，无水印版本供专业用途使用。",
    tags: ["SVG / GIF / MP4", "最高 4K", "无水印"],
  },
  {
    title: "可编辑源码",
    desc: "每一段动画都附带标准 SVG/HTML 源码，内置 CodeMirror 编辑器，支持二次修改与工程直接集成。",
    tags: ["代码编辑器", "SVG 元素编辑", "可集成"],
  },
];

const FORMATS = [
  { name: "MP4", kind: "视频文件", desc: "直接用于短视频平台、课程、PPT", accent: true },
  { name: "GIF", kind: "动态图片", desc: "微信、微博、邮件嵌入", accent: false },
  { name: "SVG", kind: "矢量动画", desc: "网页嵌入，无限缩放不失真", accent: false },
  { name: "HTML", kind: "完整项目", desc: "直接部署或二次开发", accent: false },
];

const CASES = [
  {
    href: "https://www.svganimate.ai/zh/share/69bd2595-9f0b-4b20-9590-f0219a184d84",
    src: "/animations/svganimate_case_brand.html",
    title: "片头动效",
    desc: "为品牌或视频开场制作高质感动画。",
  },
  {
    href: "https://www.svganimate.ai/zh/share/65457149-c0a9-4ed0-9614-eb1f4c8a9191",
    src: "/animations/svganimate_case_hualun.html",
    title: "知识科普",
    desc: "让抽象概念可视化，提升理解效率。",
  },
  {
    href: "https://www.svganimate.ai/zh/share/3c303103-5923-4b15-be30-51f7e34b0393",
    src: "/animations/svganimate_case_marvel.html",
    title: "功能演示",
    desc: "快速制作产品流程与功能动画。",
  },
  {
    href: "https://www.svganimate.ai/zh/share/8ad8209c-8bbd-4400-bc08-ce829ab0773a",
    src: "/animations/svganimate_case_star_war.html",
    title: "游戏动画",
    desc: "一键生成轻松有趣小游戏。",
  },
];

const TYPES = [
  { title: "Logo 动效", desc: "品牌标识开场动画，多款预设模板可选。" },
  { title: "数据可视化", desc: "图表、地图、网络图，动态呈现数据故事。" },
  { title: "SVG 小游戏", desc: "一句话生成可交互的轻量级 SVG 游戏。" },
  { title: "STEM 科普", desc: "化学、物理、数学等知识动画讲解。" },
  { title: "产品演示", desc: "产品功能流程与 UI 交互动效展示。" },
  { title: "流体 / 特效", desc: "粒子、流体、3D 旋转等视觉特效。" },
  { title: "文字动效", desc: "标题出现、文字描边等排版动效。" },
  { title: "地图动效", desc: "路径规划、区域高亮等地理信息动画。" },
];

const STEPS = [
  { no: "01", title: "输入主题 / 分镜需求", desc: "描述动画内容或选择分镜模式，AI 自动规划场景结构。" },
  { no: "02", title: "AI 生成 & 实时预览", desc: "毫秒级渲染，逐帧查看效果，用自然语言随时调整。" },
  { no: "03", title: "配音 & 字幕", desc: "选择声线、调整字幕样式，语音与画面自动对齐。" },
  { no: "04", title: "导出 & 发布", desc: "选择分辨率（720p–4K），一键导出 MP4/GIF/SVG/HTML。" },
];

export default function SvgAnimatePage() {
  return (
    <div>
      <section className="px-6 pb-12 pt-10" style={{ background: "#6BB3E8", borderBottom: "3px solid #1C1C1C" }}>
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex-1">
              <div className="mb-4 flex items-center gap-3">
                <a href="https://svganimate.ai" target="_blank" rel="noreferrer">
                  <div className="h-12 w-12 overflow-hidden rounded-xl border-2 border-[#1C1C1C] bg-white shadow-[3px_3px_0_#1C1C1C]">
                    <img src="/images/svganimate-logo.png" alt="SvgAnimate Logo" className="h-full w-full object-contain p-1" />
                  </div>
                </a>
                <span className="rounded-full border-2 border-[#1C1C1C] bg-[#1C1C1C] px-3 py-1 text-xs font-black text-[#7DD3FC]">
                  AI 动画工具
                </span>
                <span className="rounded-full border-2 border-[#1C1C1C] bg-white px-3 py-1 text-xs font-black text-[#1C1C1C]">
                  支持 HTML 视频 / 分镜
                </span>
              </div>
              <h1 className="mb-3 text-4xl font-black text-[#1C1C1C] sm:text-5xl" style={{ fontFamily: "AlimamaShuHeiTi, sans-serif" }}>
                一句话生成
                <br />
                SVG 动画 & HTML 视频
              </h1>
              <p className="mb-6 max-w-xl text-base font-semibold text-[#1C1C1C]/60">
                无需代码，无需专业软件。支持 SVG 矢量动画、多场景 HTML 视频、AI 配音字幕与 4K 导出，适合 UP 主、知识博主和教育创作者。
              </p>
              <div className="mb-8 flex flex-wrap gap-3">
                <a
                  href="https://svganimate.ai/zh"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-[#1C1C1C] bg-[#1C1C1C] px-6 py-2.5 text-sm font-black text-white shadow-[3px_3px_0_rgba(0,0,0,0.3)] transition-all hover:bg-[#333]"
                >
                  立即体验 →
                </a>
                <a
                  href="https://svganimate.ai/zh/gallery"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-[#1C1C1C] bg-white px-6 py-2.5 text-sm font-black text-[#1C1C1C] shadow-[3px_3px_0_#1C1C1C] transition-all hover:bg-[#D4E6F2]"
                >
                  查看案例库
                </a>
              </div>
              <div className="flex flex-wrap gap-3">
                {[
                  ["6000+", "用户量"],
                  ["12000+", "SVG动画"],
                  ["600+", "免费案例"],
                  ["4K", "最高分辨率"],
                ].map(([n, l]) => (
                  <div key={l} className="rounded-2xl border-2 border-[#1C1C1C] bg-white px-5 py-3 text-center shadow-[3px_3px_0_#1C1C1C]">
                    <div className="text-xl font-black text-[#1C1C1C]" style={{ fontFamily: "AlimamaShuHeiTi, sans-serif" }}>
                      {n}
                    </div>
                    <div className="text-[10px] font-bold tracking-widest text-[#1C1C1C]/50">{l}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:w-[480px]">
              <div className="overflow-hidden rounded-2xl border-2 border-[#1C1C1C] shadow-[6px_6px_0_#1C1C1C]">
                <img src="/images/svganimate-cover.png" alt="SvgAnimate 界面截图" className="w-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-14" style={{ background: "#E8F2F8" }}>
        <div className="mx-auto max-w-7xl">
          <div className="mb-8">
            <SectionBadge>HTML 视频创作</SectionBadge>
            <DisplayTitle className="mt-3 text-3xl font-black text-[#1C1C1C]">多场景 AI 视频，一键生成带配音的完整视频</DisplayTitle>
            <p className="mt-2 max-w-2xl text-sm text-[#1C1C1C]/55">
              输入主题后 AI 自动拆解分镜、生成每个场景画面与解说旁白，支持声线选择、字幕定制与高清录制导出，适合知识讲解、课程制作和短视频内容。
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl border-2 border-[#1C1C1C] shadow-[6px_6px_0_#1C1C1C]">
            <img src="/images/html-video-create.png" alt="HTML 视频创作页面截图" className="w-full object-cover" />
          </div>
        </div>
      </section>

      <section className="px-6 py-14" style={{ background: "#D4E6F2" }}>
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <SectionBadge>核心功能</SectionBadge>
            <DisplayTitle className="mt-3 text-3xl font-black text-[#1C1C1C]">从 SVG 动画到完整 AI 视频</DisplayTitle>
            <p className="mt-2 text-sm text-[#1C1C1C]/55">不止是动画生成器——支持分镜脚本、AI 配音、多格式导出的完整创作工作流。</p>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <div key={f.title} className="overflow-hidden rounded-2xl border-2 border-[#1C1C1C] bg-white shadow-[3px_3px_0_#1C1C1C]">
                <div className="p-5">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#1C1C1C] bg-[#7DD3FC]">
                    <span className="text-sm font-black text-[#1C1C1C]">◆</span>
                  </div>
                  <h3 className="mb-2 text-base font-black text-[#1C1C1C]" style={{ fontFamily: "AlimamaShuHeiTi, sans-serif" }}>
                    {f.title}
                  </h3>
                  <p className="mb-4 text-sm leading-relaxed text-[#1C1C1C]/60">{f.desc}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {f.tags.map((t) => (
                      <span key={t} className="rounded-full border border-[#1C1C1C]/20 bg-[#E8F2F8] px-2.5 py-0.5 text-[11px] font-bold text-[#1C1C1C]/70">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-14" style={{ background: "#1C1C1C" }}>
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <span className="mb-3 inline-block rounded-full border-2 border-[#7DD3FC] px-4 py-1.5 text-sm font-black text-[#7DD3FC]">
              导出格式
            </span>
            <h2 className="text-3xl font-black text-white" style={{ fontFamily: "AlimamaShuHeiTi, sans-serif" }}>
              四种格式，覆盖所有使用场景
            </h2>
            <p className="mt-2 text-sm text-white/50">最高支持 4K，无水印版本供专业发布使用。</p>
          </div>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {FORMATS.map((f) => (
              <div
                key={f.name}
                className={`overflow-hidden rounded-2xl border-2 bg-white/5 ${f.accent ? "border-[#7DD3FC]" : "border-white/15"}`}
              >
                <div className={`border-b-2 px-5 py-4 ${f.accent ? "border-[#7DD3FC] bg-[#7DD3FC]" : "border-white/10 bg-white/5"}`}>
                  <span
                    className={`text-2xl font-black ${f.accent ? "text-[#1C1C1C]" : "text-white"}`}
                    style={{ fontFamily: "AlimamaShuHeiTi, sans-serif" }}
                  >
                    {f.name}
                  </span>
                </div>
                <div className="px-5 py-4">
                  <p className="mb-1 text-sm font-black text-white">{f.kind}</p>
                  <p className="text-xs text-white/50">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-14" style={{ background: "#E8F2F8" }}>
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <SectionBadge>动效展示</SectionBadge>
            <DisplayTitle className="mt-3 text-3xl font-black text-[#1C1C1C]">多种动效风格，轻松适配不同场景</DisplayTitle>
            <p className="mt-2 text-sm text-[#1C1C1C]/55">从品牌开场到课程讲解，你的每个想法都能变成动画。</p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CASES.map((c) => (
              <a
                key={c.title}
                href={c.href}
                target="_blank"
                rel="noreferrer"
                className="group overflow-hidden rounded-2xl border-2 border-[#1C1C1C] bg-white shadow-[3px_3px_0_#1C1C1C] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#1C1C1C]"
              >
                <div className="overflow-hidden border-b-2 border-[#1C1C1C] bg-[#D4E6F2]" style={{ height: 200 }}>
                  <iframe src={c.src} title={c.title} loading="lazy" className="h-full w-full" style={{ pointerEvents: "none" }} />
                </div>
                <div className="p-4">
                  <h3 className="mb-1 font-black text-[#1C1C1C]" style={{ fontFamily: "AlimamaShuHeiTi, sans-serif" }}>
                    {c.title}
                  </h3>
                  <p className="text-xs text-[#1C1C1C]/55">{c.desc}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-14" style={{ background: "#D4E6F2" }}>
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <SectionBadge>动画类型</SectionBadge>
            <DisplayTitle className="mt-3 text-3xl font-black text-[#1C1C1C]">10+ 动画类型，覆盖创作全场景</DisplayTitle>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {TYPES.map((t) => (
              <div key={t.title} className="rounded-2xl border-2 border-[#1C1C1C] bg-white p-5 shadow-[3px_3px_0_#1C1C1C]">
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#1C1C1C] bg-[#7DD3FC]">
                  <span className="text-xs font-black">●</span>
                </div>
                <h3 className="mb-1.5 text-sm font-black text-[#1C1C1C]" style={{ fontFamily: "AlimamaShuHeiTi, sans-serif" }}>
                  {t.title}
                </h3>
                <p className="text-xs leading-relaxed text-[#1C1C1C]/55">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-14" style={{ background: "#E8F2F8" }}>
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <SectionBadge>创作流程</SectionBadge>
            <DisplayTitle className="mt-3 text-3xl font-black text-[#1C1C1C]">四步完成一段 AI 视频</DisplayTitle>
            <p className="mt-2 text-sm text-[#1C1C1C]/55">从灵感到带配音的成品视频，几分钟搞定。</p>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <div key={s.no} className="relative rounded-2xl border-2 border-[#1C1C1C] bg-white p-6 shadow-[3px_3px_0_#1C1C1C]">
                {i < STEPS.length - 1 ? (
                  <div className="absolute -right-3 top-1/2 hidden -translate-y-1/2 text-base font-black text-[#1C1C1C]/25 lg:block">
                    →
                  </div>
                ) : null}
                <div className="mb-4 text-3xl font-black text-[#7DD3FC]" style={{ fontFamily: "AlimamaShuHeiTi, sans-serif" }}>
                  {s.no}
                </div>
                <h3 className="mb-2 font-black text-[#1C1C1C]">{s.title}</h3>
                <p className="text-sm text-[#1C1C1C]/60">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-14" style={{ background: "#6BB3E8", borderTop: "3px solid #1C1C1C" }}>
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
          <div>
            <h2 className="mb-2 text-3xl font-black text-[#1C1C1C]" style={{ fontFamily: "AlimamaShuHeiTi, sans-serif" }}>
              准备好用 AI 创作你的第一个视频了吗？
            </h2>
            <p className="text-base font-semibold text-[#1C1C1C]/60">SVG 动画 · HTML 视频 · AI 配音 · 4K 导出，一站搞定。</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <a
              href="https://svganimate.ai/zh/home"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#1C1C1C] bg-[#1C1C1C] px-6 py-2.5 text-sm font-black text-white shadow-[3px_3px_0_rgba(0,0,0,0.3)] transition-all hover:bg-[#333]"
            >
              免费开始创作
            </a>
            <a
              href="https://svganimate.ai/zh/gallery"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#1C1C1C] bg-white px-6 py-2.5 text-sm font-black text-[#1C1C1C] shadow-[3px_3px_0_#1C1C1C] transition-all hover:bg-[#D4E6F2]"
            >
              浏览案例库
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
