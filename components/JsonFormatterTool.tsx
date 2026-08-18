"use client";

import Link from "next/link";
import { useDeferredValue, useEffect, useMemo, useRef, useState, startTransition } from "react";

const SAMPLE = `{
  "site": "xuanyuancode.com",
  "tool": "JSON在线格式化",
  "features": {
    "realtime": true,
    "treeView": true,
    "syntaxHighlight": true
  },
  "tags": ["json", "formatter", "viewer"],
  "stats": {
    "articles": 120,
    "tools": 5
  }
}`;

type JsonValue = string | number | boolean | null | JsonValue[] | { [k: string]: JsonValue };

function isObj(v: JsonValue): v is { [k: string]: JsonValue } {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function collectPaths(value: JsonValue, path = "$", acc: string[] = []): string[] {
  if (Array.isArray(value)) {
    acc.push(path);
    value.forEach((item, i) => collectPaths(item, `${path}[${i}]`, acc));
  } else if (isObj(value)) {
    acc.push(path);
    Object.entries(value).forEach(([k, v]) => collectPaths(v, `${path}.${k}`, acc));
  }
  return acc;
}

function collectDeepPaths(value: JsonValue, minDepth: number, path = "$", depth = 0, acc: string[] = []): string[] {
  if (Array.isArray(value) || isObj(value)) {
    if (depth >= minDepth) acc.push(path);
    const entries = Array.isArray(value) ? value.map((v, i) => [`${i}`, v] as const) : Object.entries(value);
    entries.forEach(([k, v]) => collectDeepPaths(v, minDepth, Array.isArray(value) ? `${path}[${k}]` : `${path}.${k}`, depth + 1, acc));
  }
  return acc;
}

function Arrow({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="#6e7781" style={{ transform: open ? "rotate(0deg)" : "rotate(-90deg)", transition: "all 0.3s" }} className="inline h-[1em] w-[1em] cursor-pointer">
      <path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z" />
    </svg>
  );
}

function JsonNode({
  name,
  value,
  path,
  collapsed,
  toggle,
  isRoot,
}: {
  name?: string | number;
  value: JsonValue;
  path: string;
  collapsed: Set<string>;
  toggle: (p: string) => void;
  isRoot?: boolean;
}) {
  const compound = Array.isArray(value) || isObj(value);
  const open = !collapsed.has(path);
  const size = compound ? (Array.isArray(value) ? value.length : Object.keys(value as object).length) : 0;
  const brace = Array.isArray(value) ? ["[", "]"] : ["{", "}"];

  const keyEl =
    name === undefined || isRoot ? null : typeof name === "number" ? (
      <span style={{ color: "#268bd2" }}>{name}</span>
    ) : (
      <>
        <span style={{ color: "#7c3aed" }}>&quot;</span>
        <span style={{ color: "#7c3aed" }}>{name}</span>
        <span style={{ color: "#7c3aed" }}>&quot;</span>
      </>
    );

  if (!compound) {
    let color = "#005cc5";
    let text = String(value);
    if (typeof value === "string") {
      color = "#16a34a";
      text = `"${value}"`;
    } else if (typeof value === "boolean" || value === null) {
      color = "#d73a49";
    }
    return (
      <div className="py-px">
        {keyEl}
        {keyEl ? <span style={{ color: "#24292e", marginRight: 2 }}>:</span> : null}
        <span style={{ color }}>{text}</span>
      </div>
    );
  }

  const entries = Array.isArray(value) ? value.map((v, i) => [i, v] as const) : Object.entries(value);

  return (
    <div>
      <span className="inline-flex items-center">
        <button type="button" onClick={() => toggle(path)} className="mr-0.5">
          <Arrow open={open} />
        </button>
        {keyEl}
        {keyEl ? <span style={{ color: "#24292e", marginRight: 2 }}>:</span> : null}
        <span style={{ color: "#6a737d" }}>{brace[0]}</span>
        {!open ? (
          <span className="italic" style={{ color: "#0000004d", paddingLeft: 8 }}>
            {size} items
          </span>
        ) : (
          <span className="italic" style={{ color: "#0000004d", paddingLeft: 8 }}>
            {size} items
          </span>
        )}
      </span>
      {open ? (
        <>
          <div style={{ borderLeft: "1px solid rgba(148,163,184,0.18)", paddingLeft: 15, marginLeft: 6 }}>
            {entries.map(([k, v]) => (
              <JsonNode
                key={String(k)}
                name={k}
                value={v}
                path={Array.isArray(value) ? `${path}[${k}]` : `${path}.${k}`}
                collapsed={collapsed}
                toggle={toggle}
              />
            ))}
          </div>
          <div style={{ paddingLeft: 4 }}>
            <span style={{ color: "#6a737d" }}>{brace[1]}</span>
          </div>
        </>
      ) : (
        <span style={{ color: "#6a737d", paddingLeft: 4 }}>{brace[1]}</span>
      )}
    </div>
  );
}

function Ico({ d, extra }: { d: string; extra?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="json-tool-tree-button-icon">
      <path d={d} />
      {extra ? <path d={extra} /> : null}
    </svg>
  );
}

export default function JsonFormatterTool() {
  const [raw, setRaw] = useState(SAMPLE);
  const [data, setData] = useState<JsonValue | null>(() => JSON.parse(SAMPLE));
  const [error, setError] = useState<string | null>(null);
  const [left, setLeft] = useState(50);
  const [collapsed, setCollapsed] = useState<Set<string>>(new Set());
  const deferred = useDeferredValue(raw);
  const shellRef = useRef<HTMLDivElement>(null);
  const pretty = data ? JSON.stringify(data, null, 2) : "";

  useEffect(() => {
    startTransition(() => {
      if (!deferred.trim()) {
        setData(null);
        setError(null);
        return;
      }
      try {
        setData(JSON.parse(deferred));
        setError(null);
      } catch (e) {
        setError(e instanceof Error ? e.message : "JSON 解析失败");
      }
    });
  }, [deferred]);

  const onResizeDown = () => {
    const move = (e: PointerEvent) => {
      const box = shellRef.current?.getBoundingClientRect();
      if (!box) return;
      setLeft(Math.min(75, Math.max(25, ((e.clientX - box.left) / box.width) * 100)));
    };
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };

  const copy = async () => {
    if (pretty) await navigator.clipboard.writeText(pretty);
  };
  const download = () => {
    if (!pretty) return;
    const url = URL.createObjectURL(new Blob([pretty], { type: "application/json;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "formatted.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const expandAll = () => setCollapsed(new Set());
  const collapseAll = () => {
    if (data == null) return;
    setCollapsed(new Set(collectPaths(data)));
  };
  const expandTo = (level: number) => {
    if (data == null) return;
    setCollapsed(new Set(collectDeepPaths(data, level)));
  };

  const tree = useMemo(() => {
    if (data == null) return null;
    return <JsonNode value={data} path="$" collapsed={collapsed} toggle={(p) => setCollapsed((prev) => {
      const next = new Set(prev);
      if (next.has(p)) next.delete(p);
      else next.add(p);
      return next;
    })} isRoot />;
  }, [data, collapsed]);

  return (
    <div ref={shellRef} className="json-tool-shell">
      <div className="json-tool-toolbar">
        <div className="json-tool-nav">
          <Link href="/tools" className="json-tool-back-button">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="json-tool-back-icon">
              <path d="m12 19-7-7 7-7" />
              <path d="M19 12H5" />
            </svg>
            返回
          </Link>
        </div>
        <h1>JSON在线格式化</h1>
      </div>
      <div className="json-tool-panels" style={{ gridTemplateColumns: `minmax(0, ${left}%) 8px minmax(0, ${100 - left}%)` }}>
        <section aria-label="JSON 输入区" className="json-tool-panel">
          <div className="json-tool-panel-head">
            <h3>输入 JSON</h3>
            <span>{raw.length} 个字符</span>
          </div>
          <textarea
            value={raw}
            onChange={(e) => setRaw(e.target.value)}
            placeholder='例如：{"name":"xuanyuan","skills":["reverse","security"]}'
            spellCheck={false}
            className="json-tool-input"
          />
        </section>
        <button type="button" aria-label="拖动调整左右面板宽度" className="json-tool-resizer" onPointerDown={onResizeDown} />
        <section aria-label="JSON 格式化结果" className="json-tool-panel json-tool-output">
          <div className="json-tool-panel-head">
            <h3>树形视图</h3>
            {!error && data != null ? (
              <div className="json-tool-tree-actions">
                <button type="button" className="json-tool-tree-button" onClick={download}>
                  <Ico d="M12 15V3" extra="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  下载
                </button>
                <button type="button" className="json-tool-tree-button" onClick={copy}>
                  <Ico d="M8 8h10v10H8z" extra="M4 16V4h12" />
                  复制
                </button>
                <button type="button" className="json-tool-tree-button" onClick={expandAll}>
                  一键展开
                </button>
                {[1, 2, 3, 4, 5].map((n) => (
                  <button key={n} type="button" className="json-tool-tree-button" onClick={() => expandTo(n)}>
                    {n}层
                  </button>
                ))}
                <button type="button" className="json-tool-tree-button" onClick={collapseAll}>
                  一键收起
                </button>
              </div>
            ) : null}
          </div>
          {error ? (
            <div className="json-tool-error">
              <strong>解析失败</strong>
              <p>{error}</p>
            </div>
          ) : data == null ? (
            <div className="json-tool-empty">
              <strong>等待输入</strong>
              <p>左侧输入合法 JSON 后，右侧会实时生成格式化结果和树形结构。</p>
            </div>
          ) : (
            <div className="json-tool-tree-wrap">
              <div className="json-tool-tree">{tree}</div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
