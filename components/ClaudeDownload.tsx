"use client";

import { useEffect, useState } from "react";

export function ClaudeDownloadButton() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button type="button" className="claude-topic-download-btn" onClick={() => setOpen(true)}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="claude-topic-download-btn-icon"
          aria-hidden="true"
        >
          <path d="M12 15V3" />
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <path d="m7 10 5 5 5-5" />
        </svg>
        下载Claude Code源码
      </button>
      {open ? (
        <div className="modal-overlay" onClick={() => setOpen(false)}>
          <div className="claude-topic-download-modal" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setOpen(false)} aria-label="关闭弹窗">
              ×
            </button>
            <h3>下载 Claude Code 源码</h3>
            <p>扫码关注公众号后，发送关键词 “Claude” 自动获取。</p>
            <img src="/images/gzh.png" alt="公众号二维码" className="claude-topic-download-qr" />
            <div className="claude-topic-download-tip">
              <span>关注公众号</span>
              <strong>发送 Claude</strong>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
