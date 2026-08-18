import Link from "next/link";

export default function PlaceholderPage({
  title,
  desc,
}: {
  title: string;
  desc?: string;
}) {
  return (
    <div className="px-6 py-24" style={{ background: "#E8F2F8", minHeight: "60vh" }}>
      <div className="mx-auto max-w-3xl">
        <span
          className="inline-flex items-center rounded-full border-2 border-[#1C1C1C] px-4 py-1.5 text-sm font-black"
          style={{ background: "#7DD3FC", boxShadow: "2px 2px 0 #1C1C1C" }}
        >
          {title}
        </span>
        <h1
          className="mt-6 text-4xl font-black text-[#1C1C1C]"
          style={{ fontFamily: "AlimamaShuHeiTi, sans-serif" }}
        >
          {title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-[#1C1C1C]/70">
          {desc ?? "该栏目内容正在建设中，可先回到首页浏览课程、文章与项目。"}
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-full border-2 border-[#1C1C1C] bg-[#1C1C1C] px-8 py-3.5 text-base font-black text-white"
          style={{ boxShadow: "3px 3px 0 rgba(28,28,28,0.35)" }}
        >
          返回首页
        </Link>
      </div>
    </div>
  );
}
