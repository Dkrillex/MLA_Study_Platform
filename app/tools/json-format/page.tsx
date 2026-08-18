import JsonFormatterTool from "@/components/JsonFormatterTool";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "JSON在线格式化 | MLA",
  description: "在线实时格式化 JSON，支持树形展开收起与语法高亮展示。",
};

export default function JsonFormatPage() {
  return (
    <div className="json-tool-page">
      <section className="sr-only" aria-label="JSON在线格式化页面说明">
        <h2>JSON 在线格式化工具介绍</h2>
        <p>这是一个支持 JSON 在线格式化、JSON 树形查看、JSON 展开收起、JSON 复制与 JSON 下载的在线工具页面。</p>
        <p>用户可以在左侧输入原始 JSON 内容，在右侧实时查看格式化后的树形结构，支持按层级展开、全部展开、全部收起，并可复制或下载标准 JSON 文件。</p>
      </section>
      <section className="json-tool-section">
        <JsonFormatterTool />
      </section>
    </div>
  );
}
