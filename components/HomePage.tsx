import Link from "next/link";
import { ARTICLES, COURSES, HERO_TAGS, PROJECTS, VIDEOS } from "@/lib/data";
import { EyeIcon, PlayIcon } from "@/components/icons";

function SectionHeader({
  badge,
  desc,
  href,
  cta,
  external,
}: {
  badge: string;
  desc: string;
  href?: string;
  cta?: string;
  external?: boolean;
}) {
  const ctaClass =
    "hidden shrink-0 items-center gap-1 rounded-full border-2 border-[#1C1C1C] bg-white px-5 py-2 text-sm font-bold text-[#1C1C1C] transition-all hover:-translate-y-0.5 sm:inline-flex";
  const ctaStyle = { boxShadow: "2px 2px 0 #1C1C1C" };

  return (
    <div className="mb-8 flex items-center justify-between gap-4">
      <div>
        <span
          className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#1C1C1C] px-4 py-1.5 text-sm font-black text-[#1C1C1C]"
          style={{ background: "#7DD3FC", boxShadow: "2px 2px 0 #1C1C1C" }}
        >
          {badge}
        </span>
        <p className="mt-2 text-sm font-medium text-[#1C1C1C]/55">{desc}</p>
      </div>
      {href && cta ? (
        external ? (
          <a href={href} className={ctaClass} style={ctaStyle}>
            {cta} →
          </a>
        ) : (
          <Link href={href} className={ctaClass} style={ctaStyle}>
            {cta} →
          </Link>
        )
      ) : null}
    </div>
  );
}

function TagPills({ tags }: { tags: readonly string[] }) {
  return (
    <div className="mb-2 flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <span
          key={tag}
          className="rounded-full border border-[#1C1C1C]/20 bg-[#E8F2F8] px-2.5 py-0.5 text-[11px] font-semibold text-[#1C1C1C]/70"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="relative overflow-x-hidden" style={{ background: "#E8F2F8" }}>
      <section id="hero" className="relative overflow-hidden px-6 pb-24 pt-12" style={{ background: "#6BB3E8" }}>
        <div className="pointer-events-none absolute inset-0 overflow-hidden select-none">
          <div className="absolute left-[7%] top-[32%] h-20 w-20 rotate-12 rounded-[40%] bg-[#4A94D0] opacity-60" />
          <div className="absolute right-[5%] top-[18%] h-16 w-24 -rotate-6 rounded-[40%] bg-[#4A94D0] opacity-50" />
          <div className="absolute bottom-[22%] left-[3%] h-28 w-28 rotate-45 rounded-[40%] bg-[#4A94D0] opacity-40" />
          <span className="absolute right-[22%] top-[12%] text-2xl text-[#1C1C1C]/40">✦</span>
          <span className="absolute left-[22%] top-[8%] text-xl text-[#1C1C1C]/30">✦</span>
          <span className="absolute bottom-[28%] right-[12%] text-lg text-[#1C1C1C]/25">✦</span>
          <div className="absolute bottom-8 left-8 grid grid-cols-5 gap-2 opacity-30">
            {Array.from({ length: 25 }).map((_, i) => (
              <div key={i} className="h-1.5 w-1.5 rounded-full bg-[#1C1C1C]" />
            ))}
          </div>
        </div>
        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#1C1C1C] bg-white px-5 py-2 text-sm font-bold text-[#1C1C1C] shadow-[2px_2px_0_#1C1C1C]">
              <span>⭐</span>某大厂 AI 产品负责人
            </div>
            <h1
              className="leading-[1.15] tracking-tight text-[#1C1C1C]"
              style={{
                fontFamily: "AlimamaShuHeiTi, sans-serif",
                fontSize: "clamp(2.4rem, 5vw, 3.75rem)",
                fontWeight: 900,
              }}
            >
              MLA
            </h1>
            <p className="max-w-[26rem] text-lg leading-relaxed text-[#1C1C1C]/75">
              专注AI大模型、AI智能体、AI编程、Claude Code、网络安全与逆向工程，用真实案例带你从入门到精通
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <span className="text-xs font-black tracking-widest text-[#1C1C1C]/40 uppercase">联系我</span>
              <div className="h-px w-5 bg-[#1C1C1C]/20" />
              <a
                href="mailto:cxx15113062111@gmail.com"
                className="text-sm font-semibold text-[#1C1C1C]/70 transition-colors hover:text-[#1C1C1C]"
              >
                cxx15113062111@gmail.com
              </a>
              <span className="text-sm font-semibold text-[#1C1C1C]/70">微信 chenxxxx299</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {HERO_TAGS.map((tag) => (
                <Link
                  key={tag.label}
                  href={tag.href}
                  className="rounded-full border-2 border-[#1C1C1C] px-4 py-1.5 text-xs font-bold transition-all hover:-translate-y-0.5"
                  style={{ background: "rgba(255,255,255,0.7)", color: "#1C1C1C" }}
                >
                  {tag.label}
                </Link>
              ))}
            </div>
            <div className="flex flex-wrap gap-4 pt-1">
              <Link
                href="/ai-learning"
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#1C1C1C] px-8 py-3.5 text-base font-black text-white transition-all hover:-translate-y-0.5 hover:shadow-[5px_5px_0_#1C1C1C]"
                style={{ background: "#1C1C1C", boxShadow: "3px 3px 0 rgba(28,28,28,0.35)" }}
              >
                开始学习 AI
              </Link>
              <Link
                href="/articles"
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#1C1C1C] bg-white px-8 py-3.5 text-base font-black text-[#1C1C1C] transition-all hover:-translate-y-0.5 hover:shadow-[5px_5px_0_#1C1C1C]"
                style={{ boxShadow: "3px 3px 0 #1C1C1C" }}
              >
                查看我的博客
              </Link>
            </div>
          </div>
          <div className="relative flex items-center justify-center">
            <img
              src="/images/avatar.png"
              alt="MLA"
              className="relative z-10 aspect-square w-full max-w-[500px] rounded-full object-cover transition-transform duration-700 hover:scale-[1.02]"
              style={{ filter: "drop-shadow(4px 8px 16px rgba(28,28,28,0.25))" }}
            />
          </div>
        </div>
      </section>

      <section className="px-6 py-14" style={{ background: "#E8F2F8" }}>
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            badge="🎓 我的课程"
            desc="系统化的视频课程，助你掌握核心技能"
            href="/knowledge-planet"
            cta="查看全部课程"
          />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {COURSES.map((course) => (
              <Link
                key={course.title}
                href={course.href}
                className="group flex flex-col overflow-hidden rounded-2xl border-2 border-[#1C1C1C] bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-[4px_4px_0_#1C1C1C]"
                style={{ boxShadow: "2px 2px 0 #1C1C1C" }}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={course.cover}
                    alt={course.title}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  <span
                    className={`absolute left-2.5 top-2.5 rounded-full border-2 border-[#1C1C1C] px-2.5 py-0.5 text-[10px] font-black shadow-[1.5px_1.5px_0_#1C1C1C] ${
                      course.badgeFree ? "bg-emerald-300 text-[#1C1C1C]" : "bg-[#1C1C1C] text-[#7DD3FC]"
                    }`}
                  >
                    {course.badge}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <TagPills tags={course.tags} />
                  <h3 className="mb-1.5 text-sm font-black text-[#1C1C1C] transition-colors group-hover:text-[#F97316]">
                    {course.title}
                  </h3>
                  <p className="line-clamp-2 flex-1 text-xs leading-relaxed text-[#1C1C1C]/55">{course.desc}</p>
                  <div className="mt-auto flex items-center justify-between border-t-2 border-[#1C1C1C]/10 pt-3 text-xs font-semibold text-[#1C1C1C]/50">
                    <span>{course.meta}</span>
                    <span className="rounded-full border-2 border-[#1C1C1C] bg-[#7DD3FC] px-2.5 py-0.5 text-[10px] font-bold text-[#1C1C1C]">
                      {course.type}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-14" style={{ background: "#D4E6F2" }}>
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            badge="📝 最新文章"
            desc="持续输出技术干货，记录每一次深度思考"
            href="/articles"
            cta="查看全部文章"
          />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {ARTICLES.map((article) => (
              <Link
                key={article.href}
                href={article.href}
                className="group flex flex-col overflow-hidden rounded-2xl border-2 border-[#1C1C1C] bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-[4px_4px_0_#1C1C1C]"
                style={{ boxShadow: "2px 2px 0 #1C1C1C" }}
              >
                <div className="relative h-48 overflow-hidden">
                  {article.cover ? (
                    <img
                      src={article.cover}
                      alt={article.title}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="h-full w-full" style={{ background: "#E8F2F8" }} />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  <span className="absolute left-3 top-3 rounded-full border-2 border-[#1C1C1C] bg-[#7DD3FC] px-3 py-0.5 text-xs font-bold text-[#1C1C1C]">
                    {article.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="mb-3 line-clamp-2 flex-1 text-sm font-bold leading-snug text-[#1C1C1C] transition-colors group-hover:text-[#F97316]">
                    {article.title}
                  </h3>
                  <div className="mt-auto flex items-center justify-between border-t-2 border-[#1C1C1C]/10 pt-3 text-xs font-medium text-[#1C1C1C]/50">
                    <span>{article.date}</span>
                    <span>{article.views} 阅读</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-14" style={{ background: "#E8F2F8" }}>
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            badge="▶ 我的视频"
            desc="B站热门原创视频，动画讲技术，看完就会"
            href="https://space.bilibili.com/668097429"
            cta="查看全部视频"
            external
          />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {VIDEOS.map((video) => (
              <a
                key={video.href}
                href={video.href}
                target="_blank"
                rel="noreferrer"
                className="group overflow-hidden rounded-2xl border-2 border-[#1C1C1C] bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-[4px_4px_0_#1C1C1C]"
                style={{ boxShadow: "2px 2px 0 #1C1C1C" }}
              >
                <div className="relative overflow-hidden" style={{ aspectRatio: "16/9" }}>
                  <img
                    src={video.cover}
                    alt={video.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  <span className="absolute left-3 top-3 flex items-center gap-1 rounded-full border-2 border-[#1C1C1C] bg-[#7DD3FC] px-2.5 py-0.5 text-xs font-bold text-[#1C1C1C]">
                    <EyeIcon className="h-3 w-3" />
                    {video.views}
                  </span>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-black/50">
                      <PlayIcon className="h-5 w-5 translate-x-0.5" />
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="line-clamp-2 text-sm font-bold leading-snug text-[#1C1C1C] transition-colors group-hover:text-[#F97316]">
                    {video.title}
                  </h3>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-14" style={{ background: "#E8F2F8" }}>
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            badge="🚀 精选项目"
            desc="高效便捷的开发工具，提升你的工作效率"
            href="/tools"
            cta="查看全部"
          />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {PROJECTS.map((project) => {
              const inner = (
                <>
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={project.cover}
                      alt={project.title}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    <span className="absolute left-3 top-3 rounded-full border-2 border-[#1C1C1C] bg-[#7DD3FC] px-3 py-0.5 text-xs font-bold text-[#1C1C1C]">
                      🔥 火爆
                    </span>
                  </div>
                  <div className="p-5">
                    <TagPills tags={project.tags} />
                    <h3 className="mb-1.5 text-base font-black text-[#1C1C1C] transition-colors group-hover:text-[#F97316]">
                      {project.title}
                    </h3>
                    <p className="mb-4 text-xs leading-relaxed text-[#1C1C1C]/55">{project.desc}</p>
                    <span className="inline-flex items-center gap-1 rounded-full border-2 border-[#1C1C1C] bg-[#7DD3FC] px-4 py-1.5 text-xs font-black text-[#1C1C1C] shadow-[2px_2px_0_#1C1C1C]">
                      立即体验 →
                    </span>
                  </div>
                </>
              );
              const className =
                "group overflow-hidden rounded-2xl border-2 border-[#1C1C1C] bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-[4px_4px_0_#1C1C1C]";
              const style = { boxShadow: "2px 2px 0 #1C1C1C" };
              return project.external ? (
                <a key={project.title} href={project.href} target="_blank" rel="noreferrer" className={className} style={style}>
                  {inner}
                </a>
              ) : (
                <Link key={project.title} href={project.href} className={className} style={style}>
                  {inner}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-6 py-14" style={{ background: "#D4E6F2" }}>
        <div className="mx-auto max-w-7xl">
          <SectionHeader badge="📚 更多内容" desc="书籍、学习社群，与技术人共同成长" />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <a
              href="https://search.jd.com/Search?keyword=%E8%B6%A3%E8%AF%9D%E8%AE%A1%E7%AE%97%E6%9C%BA%E5%BA%95%E5%B1%82%E6%8A%80%E6%9C%AF"
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col overflow-hidden rounded-2xl border-2 border-[#1C1C1C] bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-[4px_4px_0_#1C1C1C]"
              style={{ boxShadow: "2px 2px 0 #1C1C1C" }}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src="/images/book2.png"
                  alt="《趣话计算机底层技术》"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <span className="absolute left-3 top-3 rounded-full border-2 border-[#1C1C1C] bg-[#7DD3FC] px-3 py-0.5 text-xs font-bold text-[#1C1C1C]">
                  畅销书
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="mb-2 text-base font-black text-[#1C1C1C] transition-colors group-hover:text-[#F97316]">
                  《趣话计算机底层技术》
                </h3>
                <p className="mb-4 flex-grow text-xs leading-relaxed text-[#1C1C1C]/55">
                  公众号文章引起了广大读者喜爱，在出版社老师邀请下，我将精华文章重新编辑，并新增大量内容，编纂成书出版了，目前京东有售。
                </p>
                <span className="inline-flex items-center gap-1 rounded-full border-2 border-[#1C1C1C] bg-[#7DD3FC] px-4 py-1.5 text-xs font-black text-[#1C1C1C] shadow-[2px_2px_0_#1C1C1C]">
                  立即购买 →
                </span>
              </div>
            </a>
            <Link
              href="/knowledge-planet"
              className="group flex flex-col overflow-hidden rounded-2xl border-2 border-[#1C1C1C] bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-[4px_4px_0_#1C1C1C]"
              style={{ boxShadow: "2px 2px 0 #1C1C1C" }}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src="/images/xingqiu.jpg"
                  alt="知识星球"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <span className="absolute left-3 top-3 rounded-full border-2 border-[#1C1C1C] bg-[#7DD3FC] px-3 py-0.5 text-xs font-bold text-[#1C1C1C]">
                  知识星球
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="mb-2 text-base font-black text-[#F97316]">加入学习社群</h3>
                <p className="mb-4 flex-grow text-xs leading-relaxed text-[#1C1C1C]/55">
                  专注计算机编程和网络安全的知识星球，输出大量技术干货、学习课程、实战项目和案例分享。
                </p>
                <span className="inline-flex items-center gap-1 rounded-full border-2 border-[#1C1C1C] bg-[#7DD3FC] px-4 py-1.5 text-xs font-black text-[#1C1C1C] shadow-[2px_2px_0_#1C1C1C]">
                  火速围观 →
                </span>
              </div>
            </Link>
            <div
              className="group flex w-full flex-col overflow-hidden rounded-2xl border-2 border-[#1C1C1C] bg-white text-left"
              style={{ boxShadow: "2px 2px 0 #1C1C1C" }}
            >
              <div className="relative flex h-64 items-center justify-center bg-[#7DD3FC]">
                <span className="absolute left-3 top-3 rounded-full border-2 border-[#1C1C1C] bg-white px-3 py-0.5 text-xs font-bold text-[#1C1C1C]">
                  微信
                </span>
                <p className="px-6 text-center font-['AlimamaShuHeiTi'] text-2xl font-black text-[#1C1C1C]">
                  chenxxxx299
                </p>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="mb-2 text-base font-black text-[#1C1C1C]">加微信交流</h3>
                <p className="mb-4 flex-grow text-xs leading-relaxed text-[#1C1C1C]/55">
                  这里既有严肃的技术讨论，也有轻松的八卦吹水，还有不定时掉落的招聘信息与内推机会。
                </p>
                <span className="inline-flex items-center gap-1 rounded-full border-2 border-[#1C1C1C] bg-[#7DD3FC] px-4 py-1.5 text-xs font-black text-[#1C1C1C] shadow-[2px_2px_0_#1C1C1C]">
                  微信 chenxxxx299
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
