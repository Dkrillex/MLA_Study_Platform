import type { Metadata } from "next";
import ClaudeSimulator from "@/components/ClaudeSimulator";
import "@/app/simulator.css";

export const metadata: Metadata = {
  title: "Claude Code模拟器 | 学习 Claude Code",
  description: "基于 Claude Code 源码，模拟一次完整的 Agent loop 工作流。",
};

export default function SimulatorPage() {
  return <ClaudeSimulator />;
}
