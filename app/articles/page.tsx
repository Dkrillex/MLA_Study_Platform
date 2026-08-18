import Link from "next/link";
import { DisplayTitle, SectionBadge } from "@/components/PageBits";
import articles from "@/lib/articles.json";

const CAT_ORDER = [
  { id: "artificial-intelligence", name: "人工智能" },
  { id: "cpp", name: "C&C++编程" },
  { id: "operate-system", name: "操作系统" },
  { id: "reverse-engineering", name: "逆向工程" },
  { id: "network-security", name: "网络安全" },
  { id: "computer-network", name: "计算机网络" },
  { id: "learning-route", name: "学习路线" },
  { id: "other", name: "其他" },
] as const;

const LATEST_IDS = [
  "30c54bd6-8428-4bc0-b37e-978dc9e1e137",
  "dd113d0f-173e-40af-8a4e-e56a49386364",
  "f17f7a01-3c6e-409f-98bd-708b75f401da",
  "412f9acd-ba22-4450-be9c-ca4a766f95e7",
];

type Article = (typeof articles)[number];

function normalize(a: Article) {
  if (a.categoryId === "cpp" || a.category.startsWith("C&C++")) {
    return { ...a, category: "C&C++编程", categoryId: "cpp" };
  }
  return a;
}

export default function ArticlesPage() {
  const list = articles.map(normalize);
  const latest = LATEST_IDS.map((id) => list.find((a) => a.uuid === id)).filter(Boolean) as Article[];
  const grouped = CAT_ORDER.map((cat) => ({
    ...cat,
    items: list.filter((a) => a.categoryId === cat.id),
  }));

  return (
    <div>
      <section className="px-6 pb-10 pt-10" style={{ background: "#6BB3E8", borderBottom: "3px solid #1C1C1C" }}>
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <span
                className="text-5xl font-black text-[#1C1C1C] md:text-6xl"
                style={{ fontFamily: "AlimamaShuHeiTi, sans-serif" }}
              >
                博客
              </span>
              <p className="mt-2 text-base font-semibold text-[#1C1C1C]/60">把编程、AI、网络安全讲到你真正学懂</p>
            </div>
            <div className="flex gap-4">
              <div className="rounded-2xl border-2 border-[#1C1C1C] bg-white px-6 py-3 text-center shadow-[3px_3px_0_#1C1C1C]">
                <div className="text-3xl font-black text-[#1C1C1C]" style={{ fontFamily: "AlimamaShuHeiTi, sans-serif" }}>
                  8
                </div>
                <div className="mt-0.5 text-xs font-semibold text-[#1C1C1C]/50">分类</div>
              </div>
              <div className="rounded-2xl border-2 border-[#1C1C1C] bg-white px-6 py-3 text-center shadow-[3px_3px_0_#1C1C1C]">
                <div className="text-3xl font-black text-[#1C1C1C]" style={{ fontFamily: "AlimamaShuHeiTi, sans-serif" }}>
                  {list.length}
                </div>
                <div className="mt-0.5 text-xs font-semibold text-[#1C1C1C]/50">文章</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-12" style={{ background: "#E8F2F8" }}>
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex items-center gap-4">
            <SectionBadge>最新发布</SectionBadge>
            <DisplayTitle className="text-2xl font-black text-[#1C1C1C]">近期更新</DisplayTitle>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {latest.map((a) => (
              <Link
                key={a.uuid}
                href={`/articles/${a.uuid}`}
                className="group flex flex-col overflow-hidden rounded-2xl border-2 border-[#1C1C1C] bg-white shadow-[3px_3px_0_#1C1C1C] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_#1C1C1C]"
              >
                <div className="relative h-40 overflow-hidden bg-[#D4E6F2]">
                  {a.cover ? (
                    <img
                      src={a.cover}
                      alt={a.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform group-hover:scale-105"
                    />
                  ) : (
                    <div className="h-full w-full bg-[#D4E6F2]" />
                  )}
                  <span className="absolute left-3 top-3 rounded-full border-2 border-[#1C1C1C] bg-[#7DD3FC] px-3 py-0.5 text-xs font-bold text-[#1C1C1C]">
                    {a.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="mb-3 line-clamp-2 text-sm font-bold leading-snug text-[#1C1C1C]">{a.title}</h3>
                  <div className="mt-auto flex items-center justify-between text-xs text-[#1C1C1C]/40">
                    <span>{a.date}</span>
                    <span>{a.views} 阅读</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-12" style={{ background: "#D4E6F2" }}>
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex items-center gap-4">
            <SectionBadge>全部文章</SectionBadge>
            <DisplayTitle className="text-2xl font-black text-[#1C1C1C]">博客目录</DisplayTitle>
          </div>
          <div className="space-y-10">
            {grouped.map((cat) => (
              <div key={cat.id} id={cat.id}>
                <div className="mb-4 flex items-end gap-3">
                  <h3 className="text-xl font-black text-[#1C1C1C]" style={{ fontFamily: "AlimamaShuHeiTi, sans-serif" }}>
                    {cat.name}
                  </h3>
                  <span className="text-sm font-semibold text-[#1C1C1C]/45">{cat.items.length} 篇</span>
                </div>
                {cat.items.length === 0 ? (
                  <p className="rounded-2xl border-2 border-dashed border-[#1C1C1C]/20 bg-white/50 px-5 py-8 text-sm font-semibold text-[#1C1C1C]/40">
                    该分类暂未发布文章
                  </p>
                ) : (
                  <div className="overflow-hidden rounded-2xl border-2 border-[#1C1C1C] bg-white shadow-[3px_3px_0_#1C1C1C]">
                    {cat.items.map((a, i) => (
                      <Link
                        key={a.uuid}
                        href={`/articles/${a.uuid}`}
                        className={`flex items-center justify-between gap-4 px-5 py-3.5 transition-colors hover:bg-[#7DD3FC]/20 ${
                          i !== cat.items.length - 1 ? "border-b border-[#1C1C1C]/10" : ""
                        }`}
                      >
                        <span className="text-sm font-bold leading-snug text-[#1C1C1C]">{a.title}</span>
                        <span className="shrink-0 text-xs font-semibold text-[#1C1C1C]/40">{a.date}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
