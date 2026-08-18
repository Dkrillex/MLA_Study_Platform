import type { ReactNode } from "react";
import { DisplayTitle, SectionBadge } from "@/components/PageBits";
import { FEEDBACKS, PLANET_COURSES, PLANET_QA } from "@/lib/planet";

const ICON = {
  stroke: "currentColor",
  fill: "none",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
};

function Icon({
  name,
  className,
}: {
  name:
    | "bot"
    | "flame"
    | "briefcase"
    | "trophy"
    | "book"
    | "users"
    | "star"
    | "question"
    | "check"
    | "thumbs"
    | "message"
    | "eye"
    | "cap"
    | "laptop"
    | "chevrons";
  className?: string;
}) {
  const paths: Record<typeof name, ReactNode> = {
    bot: (
      <>
        <path d="M12 8V4H8" />
        <rect width="16" height="12" x="4" y="8" rx="2" />
        <path d="M2 14h2" />
        <path d="M20 14h2" />
        <path d="M15 13v2" />
        <path d="M9 13v2" />
      </>
    ),
    flame: <path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4" />,
    briefcase: (
      <>
        <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        <rect width="20" height="14" x="2" y="6" rx="2" />
      </>
    ),
    trophy: (
      <>
        <path d="M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978" />
        <path d="M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978" />
        <path d="M18 9h1.5a1 1 0 0 0 0-5H18" />
        <path d="M4 22h16" />
        <path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z" />
        <path d="M6 9H4.5a1 1 0 0 1 0-5H6" />
      </>
    ),
    book: (
      <>
        <path d="M12 7v14" />
        <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
      </>
    ),
    users: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <path d="M16 3.128a4 4 0 0 1 0 7.744" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <circle cx="9" cy="7" r="4" />
      </>
    ),
    star: (
      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
    ),
    question: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
        <path d="M12 17h.01" />
      </>
    ),
    check: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    thumbs: (
      <>
        <path d="M7 10v12" />
        <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" />
      </>
    ),
    message: <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />,
    eye: (
      <>
        <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
    cap: (
      <>
        <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
        <path d="M22 10v6" />
        <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
      </>
    ),
    laptop: (
      <>
        <path d="M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z" />
        <path d="M20.054 15.987H3.946" />
      </>
    ),
    chevrons: (
      <>
        <path d="m17 11-5-5-5 5" />
        <path d="m17 18-5-5-5 5" />
      </>
    ),
  };
  return (
    <svg {...ICON} className={className} aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

const META_ICONS = ["book", "users", "star"] as const;
const PERKS = [
  { icon: "★", text: "高价值干货课程学习" },
  { icon: "◎", text: "系统性的学习路径规划" },
  { icon: "✦", text: "实战项目和案例分享" },
  { icon: "👥", text: "一对一技术答疑服务" },
];
const STATS = [
  ["1700+", "星球成员"],
  ["3400+", "内容主题"],
  ["1700+", "运营天数"],
];

export default function KnowledgePlanetPage() {
  return (
    <div>
      <section className="px-6 pb-12 pt-10" style={{ background: "#6BB3E8", borderBottom: "3px solid #1C1C1C" }}>
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex-1">
              <div className="mb-4 flex items-center gap-3">
                <img
                  src="/images/zsxq.png"
                  alt="知识星球 Logo"
                  className="h-16 w-16 rounded-xl border-2 border-[#1C1C1C] object-contain shadow-[3px_3px_0_#1C1C1C]"
                />
                <span className="rounded-full border-2 border-[#1C1C1C] bg-[#1C1C1C] px-3 py-1 text-xs font-black text-[#7DD3FC]">
                  知识星球
                </span>
              </div>
              <DisplayTitle as="h1" className="mb-4 text-4xl font-black text-[#1C1C1C] sm:text-5xl">
                欢迎加入
                <br />
                我的知识星球
              </DisplayTitle>
              <div className="mb-6 flex flex-wrap gap-2">
                {PERKS.map((p) => (
                  <span
                    key={p.text}
                    className="flex items-center gap-1.5 rounded-full border-2 border-[#1C1C1C] bg-white px-4 py-1.5 text-sm font-semibold text-[#1C1C1C] shadow-[2px_2px_0_#1C1C1C]"
                  >
                    <span>{p.icon}</span>
                    {p.text}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-3">
                {STATS.map(([n, l]) => (
                  <div
                    key={l}
                    className="rounded-2xl border-2 border-[#1C1C1C] bg-white px-5 py-3 text-center shadow-[3px_3px_0_#1C1C1C]"
                  >
                    <div className="text-2xl font-black text-[#1C1C1C]" style={{ fontFamily: "AlimamaShuHeiTi, sans-serif" }}>
                      {n}
                    </div>
                    <div className="text-[10px] font-bold tracking-widest text-[#1C1C1C]/50">{l}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="w-full max-w-[300px] overflow-hidden rounded-2xl border-2 border-[#1C1C1C] bg-white shadow-[6px_6px_0_#1C1C1C]">
              <div className="border-b-2 border-[#1C1C1C] bg-[#E8F2F8]">
                <img src="/images/xq_yhq.png" alt="知识星球二维码" className="w-full object-contain" style={{ maxHeight: 260 }} />
              </div>
              <div className="space-y-2 p-5 text-sm">
                <div className="flex items-start gap-2">
                  <span className="shrink-0 font-black text-[#1C1C1C]">加入方式：</span>
                  <span className="text-[#1C1C1C]/70">扫描二维码</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="shrink-0 font-black text-[#1C1C1C]">星球价格：</span>
                  <span className="text-[#1C1C1C]/70">¥299/年（限时¥279优惠中）</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="shrink-0 font-black text-[#1C1C1C]">成员权益：</span>
                  <span className="text-[#1C1C1C]/70">所有课程学习权限 + 技术答疑 + 资源共享</span>
                </div>
                <div className="pt-2">
                  <div className="w-full rounded-full border-2 border-[#1C1C1C] bg-[#1C1C1C] px-6 py-2.5 text-center text-sm font-black text-white">
                    微信 chenxxxx299
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-12" style={{ background: "#D4E6F2" }}>
        <div className="mx-auto max-w-7xl">
          <div className="mb-8">
            <SectionBadge>专属课程</SectionBadge>
            <DisplayTitle className="mt-3 text-2xl font-black text-[#1C1C1C]">星球专属课程</DisplayTitle>
          </div>
          <div className="space-y-6">
            {PLANET_COURSES.map((c) => (
              <article key={c.title} className="overflow-hidden rounded-2xl border-2 border-[#1C1C1C] bg-white shadow-[3px_3px_0_#1C1C1C]">
                <div className="flex flex-col md:flex-row">
                  <div className="relative shrink-0 overflow-hidden md:min-h-[260px] md:w-[220px]">
                    <img
                      src={c.cover}
                      alt={c.title}
                      className="h-[180px] w-full object-cover object-top md:absolute md:inset-0 md:h-full"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-3 border-t-2 border-[#1C1C1C]/15 p-5 md:border-l-2 md:border-t-0">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-base font-black text-[#1C1C1C]" style={{ fontFamily: "AlimamaShuHeiTi, sans-serif" }}>
                        {c.title}
                      </h3>
                      <div className="flex shrink-0 items-center gap-1.5 rounded-full border-2 border-[#1C1C1C] bg-[#7DD3FC] px-2.5 py-1 text-xs font-black text-[#1C1C1C] shadow-[2px_2px_0_rgba(0,0,0,0.2)]">
                        <Icon name={c.badgeIcon} className="h-3.5 w-3.5" />
                        {c.badge}
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {c.metas.map((m, i) => (
                        <span
                          key={m}
                          className="flex items-center gap-1 rounded-full border border-[#1C1C1C]/20 bg-[#E8F2F8] px-2.5 py-0.5 text-xs text-[#1C1C1C]/70"
                        >
                          <Icon name={META_ICONS[i]} className="h-3 w-3" />
                          {m}
                        </span>
                      ))}
                    </div>
                    <p className="text-sm leading-relaxed text-[#1C1C1C]/65">{c.desc}</p>
                    {c.extra ? (
                      <p className="rounded-xl border border-amber-300/50 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-700">
                        {c.extra}
                      </p>
                    ) : null}
                    <div>
                      <p className="mb-2 text-xs font-black text-[#1C1C1C]">课程亮点：</p>
                      <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                        {c.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-1.5 text-xs text-[#1C1C1C]/65">
                            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7DD3FC]" />
                            {h}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="mt-auto pt-1">
                      <a
                        href={c.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#1C1C1C] bg-[#1C1C1C] px-4 py-1.5 text-xs font-black text-white shadow-[2px_2px_0_#1C1C1C] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:bg-[#333] hover:shadow-none"
                      >
                        了解更多 →
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-12" style={{ background: "#E8F2F8" }}>
        <div className="mx-auto max-w-7xl">
          <div className="mb-8">
            <SectionBadge>问答精华</SectionBadge>
            <DisplayTitle className="mt-3 text-2xl font-black text-[#1C1C1C]">星球历史问答精华摘选</DisplayTitle>
          </div>
          <div className="space-y-5">
            {PLANET_QA.map((qa) => (
              <article key={`${qa.user}-${qa.time}`} className="overflow-hidden rounded-2xl border-2 border-[#1C1C1C] bg-white shadow-[3px_3px_0_#1C1C1C]">
                <div className="flex items-center gap-3 border-b border-[#1C1C1C]/10 px-5 py-3">
                  <img src="/images/user-avatar.png" alt={qa.user} className="h-8 w-8 rounded-full border-2 border-[#1C1C1C] object-cover" />
                  <div className="flex-1">
                    <span className="text-sm font-black text-[#1C1C1C]">{qa.user}</span>
                    <span className="ml-2 text-xs text-[#1C1C1C]/40">{qa.time}</span>
                  </div>
                  <span className="rounded-full border border-[#1C1C1C]/20 bg-[#E8F2F8] px-2 py-0.5 text-[10px] font-bold text-[#1C1C1C]/60">
                    {qa.tag}
                  </span>
                </div>
                <div className="border-b border-[#1C1C1C]/8 bg-[#7DD3FC]/10 px-5 py-4">
                  <div className="mb-2 flex items-center gap-1.5 text-xs font-black text-[#1C1C1C]">
                    <Icon name="question" className="h-4 w-4 text-[#7DD3FC]" />
                    问题
                  </div>
                  <p className="text-sm leading-relaxed text-[#1C1C1C]/80">{qa.question}</p>
                </div>
                <div className="px-5 py-4">
                  <div className="mb-3 flex items-center gap-2">
                    <img
                      src="/images/avatar.png"
                      alt="MLA"
                      className="h-7 w-7 rounded-full border-2 border-[#1C1C1C] object-cover"
                    />
                    <span className="text-sm font-black text-[#1C1C1C]">MLA</span>
                    <span className="text-xs text-[#1C1C1C]/40">{qa.answerTime}</span>
                  </div>
                  <div className="mb-2 flex items-center gap-1.5 text-xs font-black text-emerald-700">
                    <Icon name="check" className="h-4 w-4" />
                    回答
                  </div>
                  <div className="space-y-2">
                    {qa.answer.map((p) => (
                      <p key={p.slice(0, 24)} className="text-sm leading-relaxed text-[#1C1C1C]/70">
                        {p}
                      </p>
                    ))}
                  </div>
                </div>
                <div className="flex gap-4 border-t border-[#1C1C1C]/8 px-5 py-3">
                  {[
                    ["thumbs", qa.stats[0]],
                    ["message", qa.stats[1]],
                    ["eye", qa.stats[2]],
                  ].map(([icon, n]) => (
                    <span key={icon} className="flex items-center gap-1 text-xs text-[#1C1C1C]/40">
                      <Icon name={icon as "thumbs" | "message" | "eye"} className="h-3.5 w-3.5" />
                      {n}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="mt-8 rounded-2xl border-2 border-[#1C1C1C] bg-white p-6 text-center shadow-[3px_3px_0_#1C1C1C]">
            <p className="mb-4 text-sm font-semibold text-[#1C1C1C]/70">想要获得更多技术答疑？加入知识星球，享受一对一技术指导！</p>
            <a
              href="#join"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#1C1C1C] bg-[#7DD3FC] px-6 py-2.5 text-sm font-black text-[#1C1C1C] shadow-[3px_3px_0_#1C1C1C] transition-all hover:bg-[#38BDF8]"
            >
              立即加入星球
            </a>
          </div>
        </div>
      </section>

      <section className="px-6 py-12" style={{ background: "#D4E6F2" }}>
        <div className="mx-auto max-w-7xl">
          <div className="mb-8">
            <SectionBadge>学员口碑</SectionBadge>
            <DisplayTitle className="mt-3 text-2xl font-black text-[#1C1C1C]">学员反馈</DisplayTitle>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FEEDBACKS.map((f) => (
              <div key={f.img} className="overflow-hidden rounded-2xl border-2 border-[#1C1C1C] bg-white shadow-[3px_3px_0_#1C1C1C]">
                <img
                  src={f.img}
                  alt={f.cap}
                  className="w-full border-b-2 border-[#1C1C1C] object-cover"
                  style={{ minHeight: 360, maxHeight: 480 }}
                />
                <div className="px-4 py-3">
                  <p className="text-xs font-semibold text-[#1C1C1C]/60">{f.cap}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="join" className="px-6 py-14" style={{ background: "#1C1C1C" }}>
        <div className="mx-auto max-w-7xl text-center">
          <span className="mb-4 inline-block rounded-full border-2 border-[#7DD3FC] px-4 py-1.5 text-sm font-black text-[#7DD3FC]">
            立即加入
          </span>
          <h2 className="mb-3 text-3xl font-black text-white" style={{ fontFamily: "AlimamaShuHeiTi, sans-serif" }}>
            开始您的技术学习之旅
          </h2>
          <p className="mb-8 text-base text-white/55">加入知识星球，获取所有课程资源和技术支持</p>
          <div className="mb-10 flex flex-wrap justify-center gap-4">
            {[
              ["cap", "完整的学习体系"],
              ["laptop", "真实项目经验"],
              ["users", "技术交流互助"],
            ].map(([icon, text]) => (
              <div
                key={text}
                className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white"
              >
                <Icon name={icon as "cap" | "laptop" | "users"} className="h-4 w-4 text-[#7DD3FC]" />
                {text}
              </div>
            ))}
          </div>
          <div className="mb-6 flex justify-center">
            <img
              src="/images/xq_yhq.png"
              alt="知识星球二维码"
              className="h-[280px] w-[280px] rounded-2xl object-contain drop-shadow-[6px_6px_10px_rgba(0,0,0,0.4)]"
            />
          </div>
          <div className="flex items-center justify-center gap-1.5 text-sm font-black text-[#7DD3FC]">
            <Icon name="chevrons" className="h-4 w-4" />
            扫描上方二维码立即加入
            <Icon name="chevrons" className="h-4 w-4" />
          </div>
        </div>
      </section>
    </div>
  );
}
