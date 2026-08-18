export function SectionBadge({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="rounded-full border-2 border-[#1C1C1C] px-4 py-1.5 text-sm font-black text-[#1C1C1C]"
      style={{ background: "#7DD3FC", boxShadow: "2px 2px 0 #1C1C1C" }}
    >
      {children}
    </span>
  );
}

export function DisplayTitle({
  children,
  className = "",
  as: Tag = "h2",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  return (
    <Tag className={className} style={{ fontFamily: "AlimamaShuHeiTi, sans-serif" }}>
      {children}
    </Tag>
  );
}
