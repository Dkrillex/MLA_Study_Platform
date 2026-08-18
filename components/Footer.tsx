import Link from "next/link";

export default function Footer() {
  return (
    <footer style={{ background: "#1C1C1C" }} className="px-6 pb-8 pt-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 border-b border-white/10 pb-12 md:grid-cols-[2fr_1fr_1.6fr]">
          <div className="flex gap-4">
            <Link href="/" className="flex-shrink-0">
              <div className="h-14 w-14 overflow-hidden rounded-2xl border-2 border-white/20">
                <img src="/images/avatar.png" alt="MLA" className="h-full w-full object-cover" />
              </div>
            </Link>
            <div>
            <Link
              href="/"
              className="mb-2 block font-['AlimamaShuHeiTi'] text-xl font-black text-white"
            >
              MLA
            </Link>
            <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>
              专注人工智能、AI 编程、网络安全、逆向工程与计算机基础，用高质量内容帮助更多人建立真正扎实的技术理解。
            </p>
            </div>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-black uppercase tracking-widest" style={{ color: "#7DD3FC" }}>
              内容
            </h3>
            <ul className="space-y-3">
              <li>
                <Link className="text-sm transition-colors hover:text-white" style={{ color: "rgba(255,255,255,0.55)" }} href="/articles">
                  博客文章
                </Link>
              </li>
              <li>
                <Link className="text-sm transition-colors hover:text-white" style={{ color: "rgba(255,255,255,0.55)" }} href="/ai-learning">
                  AI 学习
                </Link>
              </li>
              <li>
                <Link className="text-sm transition-colors hover:text-white" style={{ color: "rgba(255,255,255,0.55)" }} href="/learn-claude-code">
                  Claude Code
                </Link>
              </li>
              <li>
                <Link className="text-sm transition-colors hover:text-white" style={{ color: "rgba(255,255,255,0.55)" }} href="/tools">
                  发现工具
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-black uppercase tracking-widest" style={{ color: "#7DD3FC" }}>
              联系我
            </h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <span className="text-xs font-bold" style={{ color: "#7DD3FC" }}>
                  邮箱
                </span>
                <a
                  href="mailto:cxx15113062111@gmail.com"
                  className="text-sm transition-colors hover:text-white"
                  style={{ color: "rgba(255,255,255,0.55)" }}
                >
                  cxx15113062111@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-xs font-bold" style={{ color: "#7DD3FC" }}>
                  微信
                </span>
                <span className="text-sm" style={{ color: "rgba(255,255,255,0.55)" }}>
                  chenxxxx299
                </span>
              </li>
            </ul>
          </div>
        </div>
        <div className="grid items-center gap-4 pt-8 sm:grid-cols-2">
          <p className="text-center text-sm sm:text-left" style={{ color: "rgba(255,255,255,0.35)" }}>
            © 2026 MLA. 保留所有权利。
          </p>
          <a
            href="https://beian.miit.gov.cn/"
            target="_blank"
            rel="noreferrer"
            className="justify-self-center text-sm transition-colors hover:text-white sm:justify-self-end"
            style={{ color: "rgba(255,255,255,0.35)" }}
          >
            粤ICP备2025124678号-3
          </a>
        </div>
      </div>
    </footer>
  );
}
