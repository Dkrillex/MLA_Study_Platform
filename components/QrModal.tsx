"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

type QrKind = "gzh" | "group" | null;

type QrContextValue = {
  openGzh: () => void;
  openGroup: () => void;
};

const QrContext = createContext<QrContextValue | null>(null);

export function useQrModal() {
  const ctx = useContext(QrContext);
  if (!ctx) {
    throw new Error("useQrModal must be used within QrProvider");
  }
  return ctx;
}

export function WechatButton({
  className,
  title,
  kind = "gzh",
  style,
  children,
}: {
  className?: string;
  title?: string;
  kind?: "gzh" | "group";
  style?: CSSProperties;
  children: ReactNode;
}) {
  const { openGzh, openGroup } = useQrModal();
  return (
    <button
      type="button"
      title={title}
      className={className}
      style={style}
      onClick={kind === "group" ? openGroup : openGzh}
    >
      {children}
    </button>
  );
}

export function QrProvider({ children }: { children: ReactNode }) {
  const [kind, setKind] = useState<QrKind>(null);

  const close = useCallback(() => setKind(null), []);
  const openGzh = useCallback(() => setKind("gzh"), []);
  const openGroup = useCallback(() => setKind("group"), []);

  useEffect(() => {
    if (!kind) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [kind, close]);

  return (
    <QrContext.Provider value={{ openGzh, openGroup }}>
      {children}
      {kind ? (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50 px-6"
          onClick={close}
        >
          <div
            className="w-full max-w-xs rounded-2xl border-2 border-[#1C1C1C] bg-white p-6 text-center"
            style={{ boxShadow: "4px 4px 0 #1C1C1C" }}
            onClick={(e) => e.stopPropagation()}
          >
            <p className="mb-4 font-black text-[#1C1C1C]">
              {kind === "gzh" ? "扫码关注公众号" : "扫码加入技术交流群"}
            </p>
            <img
              src={kind === "gzh" ? "/images/gzh.png" : "/images/wechat_xuanyuanuncle.jpg"}
              alt={kind === "gzh" ? "公众号二维码" : "技术交流群二维码"}
              className="mx-auto w-full rounded-xl border-2 border-[#1C1C1C] object-contain"
            />
            <button
              type="button"
              onClick={close}
              className="mt-5 w-full rounded-full border-2 border-[#1C1C1C] bg-[#7DD3FC] py-2 text-sm font-black text-[#1C1C1C]"
            >
              关闭
            </button>
          </div>
        </div>
      ) : null}
    </QrContext.Provider>
  );
}
