import Link from "next/link";
import { notFound } from "next/navigation";
import { CLAUDE_GROUPS, findClaudeLesson } from "@/lib/claude-code";

export function generateStaticParams() {
  return CLAUDE_GROUPS.flatMap((g) => g.items.map((i) => ({ slug: i.slug })));
}

export default async function ClaudeLessonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const lesson = findClaudeLesson(slug);
  if (!lesson) notFound();

  return (
    <div className="px-6 py-24" style={{ background: "#E8F2F8", minHeight: "60vh" }}>
      <div className="mx-auto max-w-3xl">
        <span
          className="inline-flex items-center rounded-full border-2 border-[#1C1C1C] px-4 py-1.5 text-sm font-black"
          style={{ background: "#7DD3FC", boxShadow: "2px 2px 0 #1C1C1C" }}
        >
          {lesson.group}
        </span>
        <h1 className="mt-6 text-4xl font-black text-[#1C1C1C]" style={{ fontFamily: "AlimamaShuHeiTi, sans-serif" }}>
          {lesson.title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-[#1C1C1C]/70">
          本章正文正在接入中。可先返回 Claude Code 目录继续浏览其他章节。
        </p>
        <Link
          href="/learn-claude-code"
          className="mt-8 inline-flex rounded-full border-2 border-[#1C1C1C] bg-[#1C1C1C] px-8 py-3.5 text-base font-black text-white"
          style={{ boxShadow: "3px 3px 0 rgba(28,28,28,0.35)" }}
        >
          返回目录
        </Link>
      </div>
    </div>
  );
}
