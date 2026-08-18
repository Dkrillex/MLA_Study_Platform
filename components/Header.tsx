"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV_LINKS } from "@/lib/data";
import { CloseIcon, MenuIcon } from "./icons";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header id="mainHeader" className="fixed left-0 right-0 top-0 z-50 transition-all duration-300">
      <div
        className="absolute inset-0 border-b border-white/10"
        style={{ background: "rgba(28,28,28,0.96)", backdropFilter: "blur(12px)" }}
      />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-10">
            <Link href="/" className="flex flex-shrink-0 items-center gap-2.5 transition-opacity hover:opacity-80">
              <div className="h-10 w-10 overflow-hidden rounded-xl border border-white/20">
                <img src="/images/avatar.png" alt="MLA" className="h-full w-full object-cover" />
              </div>
              <span className="text-lg font-black text-white" style={{ fontFamily: "AlimamaShuHeiTi, sans-serif" }}>
                MLA
              </span>
            </Link>
            <nav className="hidden items-center gap-6 md:flex">
              {NAV_LINKS.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative text-sm font-semibold transition-colors ${
                      active ? "text-[#7DD3FC]" : "text-white/60 hover:text-white"
                    }`}
                    style={{ fontFamily: "AlimamaShuHeiTi, sans-serif" }}
                  >
                    {item.label}
                    {active ? (
                      <span className="absolute -bottom-[21px] left-1/2 h-0.5 w-full -translate-x-1/2 rounded-full bg-[#7DD3FC]" />
                    ) : null}
                  </Link>
                );
              })}
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              className="rounded-lg p-2 text-white/70 transition-colors hover:bg-white/10 hover:text-white md:hidden"
              aria-label="Toggle menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>
      {open ? (
        <div className="relative border-t border-white/10 bg-[#1C1C1C] px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-3 py-2 text-sm font-semibold ${
                  isActive(item.href) ? "bg-white/10 text-[#7DD3FC]" : "text-white/70"
                }`}
                style={{ fontFamily: "AlimamaShuHeiTi, sans-serif" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
