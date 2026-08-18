import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "MLA | 个人官方网站",
  description:
    "MLA 官方网站，专注人工智能、AI 编程、AI 智能体、网络安全、逆向工程与计算机基础，分享高质量技术干货、原创教程与课程，助力程序员系统成长。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>
        <div className="app-shell">
          <Header />
          <main className="main-content">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
