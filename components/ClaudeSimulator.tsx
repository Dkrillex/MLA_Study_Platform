"use client";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import simStepsData from "@/lib/simulator/sim-steps.json";
import simLoopData from "@/lib/simulator/sim-loop.json";
import simToolsData from "@/lib/simulator/sim-tools.json";
import simCommandsData from "@/lib/simulator/sim-commands.json";
import simFeaturesData from "@/lib/simulator/sim-features.json";
import toolTutorials from "@/lib/simulator/tool-tutorials.json";

type Lane = "model" | "claude" | "tools";

type SimMessage = {
  id: string;
  from: Lane;
  to: Lane;
  badge: string;
  title: string;
  summary: string;
};

type DiffLine = { type: string; lineNum: number; text: string };

type TerminalItem = {
  kind: string;
  label?: string;
  text?: string;
  state?: string;
  tool?: string;
  status?: string;
  input?: string;
  lines?: string[];
  file?: string;
  summary?: string;
  diff?: DiffLine[];
};

type Payload = {
  messageId: string;
  detailTitle: string;
  label: string;
  partType: string;
  content: string;
};

type SimStep = {
  id: number;
  stepId: string;
  kicker: string;
  title: string;
  explanation: string;
  messages: SimMessage[];
  terminal: TerminalItem[];
  payloads: Payload[];
  sourceRefs: { file: string; note: string }[];
};

type LoopStep = {
  num: number;
  name: string;
  title: string;
  file: string;
  summary: string;
  explanation: string;
  headline: string;
  visualTitle?: string;
  visualLines?: string[];
  code: string;
};

type ToolItem = {
  name: string;
  experimental?: boolean;
  apiName?: string;
  summary?: string;
  description?: string;
  file?: string;
  required?: string[];
};

type CommandItem = {
  name: string;
  experimental?: boolean;
  summary?: string;
  source?: string;
};

type FeatureItem = {
  name: string;
  desc: string;
  howItWorks: string;
  activation: string;
  files: string[];
};

const SCENARIO = simStepsData.scenario;
const STEPS = simStepsData.steps as SimStep[];
const LOOP_STEPS = simLoopData.steps as LoopStep[];
const TOOL_CATS = simToolsData.categories as { category: string; tools: ToolItem[] }[];
const CMD_CATS = simCommandsData.categories as { category: string; commands: CommandItem[] }[];
const FEATURES = simFeaturesData as FeatureItem[];
const TOOL_TUTORIALS = toolTutorials as Record<string, { summary: string; href: string }>;

const LANES: Lane[] = ["model", "claude", "tools"];
const LANE_X = { model: 122, claude: 500, tools: 878 } as const;
const LANE_PCT = { model: 12.2, claude: 50, tools: 87.8 } as const;
const LANE_COLOR = { model: "#3b82f6", claude: "#d97757", tools: "#0f766e" } as const;
const LANE_TITLE = { model: "Claude LLM", claude: "Claude Code", tools: "Tools" } as const;

const NAV_ITEMS = [
  { id: "sim-section-top", label: "模拟器" },
  { id: "arch-section-1", label: "Agent循环" },
  { id: "arch-section-3", label: "工具系统" },
  { id: "arch-section-4", label: "命令目录" },
  { id: "arch-section-5", label: "隐藏功能" },
] as const;

const THINKING_WORDS = [
  "Thinking",
  "Pondering",
  "Marinating",
  "Cogitating",
  "Ruminating",
  "Scheming",
  "Plotting",
  "Brewing",
  "Contemplating",
  "Noodling",
  "Philosophizing",
  "Calculating",
  "Vibing",
  "Meditating",
];

const ACTIVITY = [
  ["2m ago", "Updated project memory"],
  ["1h ago", "Analyzed skill discovery"],
  ["3d ago", "Added MCP integration"],
  ["1w ago", "Updated system prompt"],
] as const;

const FALLBACK_TOOL = "当前站内还没有为它单独写源码拆解教程，建议先看工具系统总览，再回到这里对照理解它在 Claude Code 里的职责。";
const FALLBACK_CMD = "当前站内还没有为它单独写源码拆解教程，建议先看命令目录总览，再对照理解它在 Claude Code 里的职责。";

function ClaudeMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <path
        d="M895.914667 467.157333H1024v132.352h-128v129.194667h-63.445333V853.333333H768v-124.629333h-63.445333V853.333333H640v-124.629333H384V853.333333H319.488v-124.629333H256V853.333333H191.445333v-124.629333H128V599.466667H0v-132.266667h128V213.333333h767.914667v253.824zM256 467.157333h63.488V345.685333H256v121.472z m448.426667 0H768V345.685333h-63.573333v121.472z"
        fill="currentColor"
      />
    </svg>
  );
}

function ModelIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M12 2.2 13.4 8.1 19.2 9.6 13.4 11.1 12 17 10.6 11.1 4.8 9.6 10.6 8.1 12 2.2Zm6.8 11.3 1 3.8 3.7.9-3.7.9-1 3.8-1-3.8-3.7-.9 3.7-.9 1-3.8ZM5.2 14.4l.7 2.5 2.5.6-2.5.6-.7 2.5-.7-2.5-2.5-.6 2.5-.6.7-2.5Z" />
    </svg>
  );
}

function ToolsIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path
        fillRule="evenodd"
        d="M12 6.75a5.25 5.25 0 0 1 6.775-5.025.75.75 0 0 1 .313 1.248l-3.32 3.319c.063.475.276.934.641 1.299.365.365.824.578 1.3.64l3.318-3.319a.75.75 0 0 1 1.248.313 5.25 5.25 0 0 1-5.472 6.756c-1.018-.086-1.87.1-2.309.634L7.344 21.3A3.298 3.298 0 1 1 2.7 16.657l8.684-7.151c.533-.44.72-1.291.634-2.309A5.342 5.342 0 0 1 12 6.75ZM4.117 19.125a.75.75 0 0 1 .75-.75h.008a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75h-.008a.75.75 0 0 1-.75-.75v-.008Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

const ACTOR_ICON = { model: ModelIcon, claude: ClaudeMark, tools: ToolsIcon } as const;

function ChevronLeft({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M15 18 9 12l6-6" />
    </svg>
  );
}

function PlayIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

function ReplayIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 12a9 9 0 1 0 3-6.7" />
      <path d="M3 4v5h5" />
    </svg>
  );
}

function renderInline(text: string) {
  return text.split(/(`[^`]+`)/g).map((part, i) =>
    part.startsWith("`") && part.endsWith("`") ? (
      <code key={i} className="arch-inline-code">
        {part.slice(1, -1)}
      </code>
    ) : (
      <span key={i}>{part}</span>
    ),
  );
}

function highlightProse(text: string) {
  const re =
    /("(?:[^"\\]|\\.)*")|(`[^`]+`)|(\b[A-Z][A-Z0-9_]{2,}\b)|(\b[a-z][a-zA-Z0-9]*(?:_[a-zA-Z0-9]+)+\b)|(\b(?:[A-Z][a-z][a-zA-Z0-9]*){2,}\b)|(\b\d[\d,+.k]*\b)/g;
  const nodes: ReactNode[] = [];
  let last = 0;
  let i = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) nodes.push(text.slice(last, m.index));
    nodes.push(
      <span key={i++} className="prose-em">
        {m[0]}
      </span>,
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

function WelcomeScreen() {
  return (
    <fieldset className="cc-welcome">
      <legend className="cc-welcome-legend">
        ── <span className="cc-legend-brand">Claude Code</span> <span className="cc-legend-ver">v2.0.0</span> ──
      </legend>
      <div className="cc-welcome-body">
        <div className="cc-welcome-left">
          <p className="cc-greeting">Welcome back MLA!</p>
          <ClaudeMark className="cc-robot-svg h-20 w-20" />
          <p className="cc-model-line">claude-sonnet-4-6 · Max 20x</p>
          <p className="cc-path-line">/users/mla/code</p>
        </div>
        <div className="cc-welcome-right">
          <div className="cc-right-section">
            <p className="cc-section-title">Recent activity</p>
            <div className="cc-activity-list">
              {ACTIVITY.map(([time, desc]) => (
                <div key={time} className="cc-activity-row">
                  <span className="cc-act-time">{time}</span>
                  <span className="cc-act-desc">{desc}</span>
                </div>
              ))}
              <span className="cc-more">... /resume for more</span>
            </div>
          </div>
          <div className="cc-right-sep" />
          <div className="cc-right-section">
            <p className="cc-section-title">What&apos;s new</p>
            <div className="cc-new-list">
              <span>/skills for skill management</span>
              <span>/agents to create subagents</span>
              <span>ctrl+b to background bashes</span>
              <span className="cc-more">... /help for more</span>
            </div>
          </div>
        </div>
      </div>
    </fieldset>
  );
}

function ThinkingLine({ state }: { state?: string }) {
  const [word, setWord] = useState(() => Math.floor(Math.random() * THINKING_WORDS.length));
  const [sec, setSec] = useState(0);
  useEffect(() => {
    const a = setInterval(() => setWord((n) => (n + 1) % THINKING_WORDS.length), 2800);
    const b = setInterval(() => setSec((n) => n + 1), 1000);
    return () => {
      clearInterval(a);
      clearInterval(b);
    };
  }, []);
  return (
    <div className="cli-thinking-line">
      <span className="cli-thinking-bullet">·</span>
      <span className="cli-thinking-word">{THINKING_WORDS[word]}…</span>
      <span className="cli-thinking-meta">
        ({sec}s · {state || "thinking"})
      </span>
    </div>
  );
}

function TypedPrompt({ text, statusText, onComplete }: { text: string; statusText: string; onComplete: () => void }) {
  const [shown, setShown] = useState("");
  const [done, setDone] = useState(false);
  const doneRef = useRef(onComplete);
  useEffect(() => {
    doneRef.current = onComplete;
  }, [onComplete]);
  useEffect(() => {
    setShown("");
    setDone(false);
    let i = 0;
    const timer = setInterval(() => {
      i += 1;
      setShown(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(timer);
        setDone(true);
        doneRef.current();
      }
    }, 80);
    return () => clearInterval(timer);
  }, [text]);
  return (
    <div className="cli-step-chunk">
      <div className="cli-prompt-line">
        <span className="cli-prompt-gt">&gt;</span>
        <span className="cli-prompt-text">
          {shown}
          {!done && <span className="sim-cli-cursor" aria-hidden />}
        </span>
      </div>
      {done && statusText ? (
        <div className="cli-status-line">
          <span className="cli-status-dot" />
          <span className="cli-status-label" />
          <span className="cli-status-text">{statusText}</span>
        </div>
      ) : null}
    </div>
  );
}

function TerminalItemView({ item }: { item: TerminalItem }) {
  switch (item.kind) {
    case "prompt":
      return (
        <div className="cli-prompt-line">
          <span className="cli-prompt-gt">&gt;</span>
          <span className="cli-prompt-text">{item.text}</span>
        </div>
      );
    case "thinking":
      return <ThinkingLine state={item.state} />;
    case "status":
      return (
        <div className="cli-status-line">
          <span className="cli-status-dot" />
          <span className="cli-status-label">{item.label}</span>
          <span className="cli-status-text">{item.text}</span>
        </div>
      );
    case "assistant":
      return (
        <div className="cli-response-block">
          <div className="cli-response-head">
            <span className="cli-resp-icon">◆</span>
            <span className="cli-resp-name">{item.label}</span>
            <span className="cli-stream-pill">streaming</span>
          </div>
          <p className="cli-resp-text">{item.text}</p>
        </div>
      );
    case "tool_call":
      return (
        <div className={`cli-tool-block cli-tool-${item.status}`}>
          <div className="cli-tool-row">
            <span className={`cli-tool-dot cli-tool-dot--${item.status}`}>●</span>
            <span className="cli-tool-name">{item.tool}</span>
            <span className="cli-tool-paren">(</span>
            <span className="cli-tool-input">{item.input}</span>
            <span className="cli-tool-paren">)</span>
            <span className={`cli-tool-tag cli-tool-tag--${item.status}`}>{item.status}</span>
          </div>
        </div>
      );
    case "tool_result":
      return (
        <div className="cli-result-block">
          <div className="cli-result-head">
            <span className="cli-result-arrow">▸</span>
            <span className="cli-tool-name">{item.tool}</span>
            <span className="cli-result-tag">result</span>
          </div>
          <div className="cli-result-lines">
            {(item.lines || []).map((line) => (
              <span key={line} className="cli-result-line">
                {line}
              </span>
            ))}
          </div>
        </div>
      );
    case "tool_diff":
      return (
        <div className="cli-diff-block">
          <div className="cli-tool-row">
            <span className="cli-tool-dot cli-tool-dot--completed">●</span>
            <span className="cli-tool-name">{item.tool}</span>
            <span className="cli-tool-paren">(</span>
            <span className="cli-diff-filepath">{item.file}</span>
            <span className="cli-tool-paren">)</span>
          </div>
          <div className="cli-diff-summary">└ {item.summary}</div>
          <div className="cli-diff-table">
            {(item.diff || []).map((row, i) => (
              <div key={i} className={`cli-diff-row cli-diff-row--${row.type}`}>
                <span className="cli-diff-ln">{row.lineNum}</span>
                <span className="cli-diff-sign">{row.type === "removed" ? "−" : row.type === "added" ? "+" : " "}</span>
                <span className="cli-diff-text">{row.text}</span>
              </div>
            ))}
          </div>
        </div>
      );
    default:
      return null;
  }
}

function SequenceDiagram({
  messages,
  onSelect,
}: {
  messages: SimMessage[];
  onSelect: (msg: SimMessage) => void;
}) {
  const height = Math.max(88 * messages.length + 40, 584);
  return (
    <div className="seq-msg-area" style={{ height }}>
      <svg className="seq-svg" viewBox={`0 0 1000 ${height}`} preserveAspectRatio="none" aria-hidden style={{ height }}>
        <defs>
          {LANES.map((lane) => (
            <marker
              key={lane}
              id={`ah-${lane}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto"
            >
              <path d="M0,1.5 L8.5,5 L0,8.5 Z" fill={LANE_COLOR[lane]} />
            </marker>
          ))}
        </defs>
        {LANES.map((lane) => (
          <line
            key={lane}
            x1={LANE_X[lane]}
            y1={0}
            x2={LANE_X[lane]}
            y2={height}
            stroke={LANE_COLOR[lane]}
            strokeWidth={2}
            strokeOpacity={0.18}
          />
        ))}
        {messages.map((msg, i) => {
          const y = 88 * i + 66;
          const x1 = LANE_X[msg.from];
          const x2 = LANE_X[msg.to];
          const self = msg.from === msg.to;
          const color = LANE_COLOR[msg.from];
          if (self) {
            const mid = x1 + 56;
            return (
              <path
                key={msg.id}
                d={`M${x1},${y - 20} L${mid},${y - 20} L${mid},${y + 16} L${x1 + 2},${y + 16}`}
                fill="none"
                stroke={color}
                strokeWidth={1.8}
                strokeOpacity={0.75}
                markerEnd={`url(#ah-${msg.from})`}
              />
            );
          }
          const right = x2 > x1;
          return (
            <line
              key={msg.id}
              x1={x1}
              y1={y}
              x2={right ? x2 - 14 : x2 + 14}
              y2={y}
              stroke={color}
              strokeWidth={1.8}
              markerEnd={`url(#ah-${msg.from})`}
            />
          );
        })}
      </svg>
      {messages.map((msg, i) => {
        const self = msg.from === msg.to;
        const left = self ? LANE_PCT[msg.from] + 4.8 : (LANE_PCT[msg.from] + LANE_PCT[msg.to]) / 2;
        return (
          <button
            key={msg.id}
            type="button"
            className={`seq-label seq-label--${msg.from}${self ? " seq-label--self" : ""}`}
            style={{ left: `${left}%`, top: 88 * i + 66 }}
            onClick={() => onSelect(msg)}
          >
            <span className={`seq-label-badge seq-label-badge--${msg.from}`}>{msg.badge}</span>
            <span className="seq-label-text">{msg.title}</span>
          </button>
        );
      })}
    </div>
  );
}

function LoopVisual({ step }: { step: LoopStep }) {
  const demo = "Find all TODO comments in src/ and create a summary";
  switch (step.num) {
    case 1:
      return (
        <div className="arch-demo-terminal">
          <div className="arch-demo-terminal-head">
            <span className="arch-demo-dot" />
            <span>{step.visualTitle}</span>
          </div>
          <div className="arch-demo-terminal-body">
            <span className="arch-demo-prompt">$</span>
            <span className="arch-demo-typing-wrap">
              <span className="arch-demo-typing-text" style={{ "--typing-steps": demo.length } as CSSProperties}>
                {demo}
              </span>
              <span className="arch-demo-caret" />
            </span>
          </div>
        </div>
      );
    case 2: {
      const lines = [
        <span key="a" className="arch-json-punc">
          {"{"}
        </span>,
        <>
          {"  "}
          <span className="arch-json-key">&quot;role&quot;</span>
          <span className="arch-json-punc">: </span>
          <span className="arch-json-string">&quot;user&quot;</span>
          <span className="arch-json-punc">,</span>
        </>,
        <>
          {"  "}
          <span className="arch-json-key">&quot;content&quot;</span>
          <span className="arch-json-punc">: [</span>
        </>,
        <>
          {"    "}
          <span className="arch-json-punc">{"{"}</span>
        </>,
        <>
          {"      "}
          <span className="arch-json-key">&quot;type&quot;</span>
          <span className="arch-json-punc">: </span>
          <span className="arch-json-string">&quot;text&quot;</span>
          <span className="arch-json-punc">,</span>
        </>,
        <>
          {"      "}
          <span className="arch-json-key">&quot;text&quot;</span>
          <span className="arch-json-punc">: </span>
          <span className="arch-json-string">
            &quot;{demo}&quot;
          </span>
        </>,
        <>
          {"    "}
          <span className="arch-json-punc">{"}"}</span>
        </>,
        <>
          {"  "}
          <span className="arch-json-punc">]</span>
        </>,
        <span key="z" className="arch-json-punc">
          {"}"}
        </span>,
      ];
      return (
        <div className="arch-demo-message-build">
          <div className="arch-demo-input-pill">{demo}</div>
          <div className="arch-demo-message-arrow">wrap</div>
          <div className="arch-demo-json-card">
            {lines.map((line, i) => (
              <div key={i} className="arch-demo-json-line" style={{ animationDelay: `${120 * i}ms` }}>
                {line}
              </div>
            ))}
          </div>
        </div>
      );
    }
    case 3:
      return (
        <div className="arch-demo-history-stack">
          {[
            { role: "user", text: "Set up the project structure" },
            { role: "assistant", text: "I'll create the directory layout..." },
            { role: "user", text: "Now add the database models" },
            { role: "user", text: "Find all TODO comments...", isNew: true },
          ].map((row, i) => (
            <div
              key={row.text}
              className={`arch-demo-history-item${row.isNew ? " new" : ""}`}
              style={{ animationDelay: `${150 * i}ms` }}
            >
              <span className={`arch-demo-history-role ${row.role}`}>[{row.role}]</span>
              <span className="arch-demo-history-text">{row.text}</span>
              {row.isNew ? <span className="arch-demo-history-badge">NEW</span> : null}
            </div>
          ))}
        </div>
      );
    case 4:
      return (
        <div className="arch-demo-system-build">
          <div className="arch-demo-system-sources">
            {["CLAUDE.md", "40 tools", "memory", "context"].map((chip, i) => (
              <div key={chip} className="arch-demo-system-chip" style={{ animationDelay: `${180 * i}ms` }}>
                {chip}
              </div>
            ))}
          </div>
          <div className="arch-demo-system-final">
            <div className="arch-demo-system-title">System Prompt</div>
            <div className="arch-demo-system-subtitle">CLAUDE.md + 40 tools + memory + context</div>
          </div>
        </div>
      );
    case 5:
      return (
        <div className="arch-demo-api-stream">
          <div className="arch-demo-api-top">
            <div className="arch-demo-machine-card">Your Machine</div>
            <div className="arch-demo-api-link">
              <div className="arch-demo-api-link-line" />
              <div className="arch-demo-api-dot request" />
              <div className="arch-demo-api-dot response" />
            </div>
            <div className="arch-demo-claude-card">Claude API</div>
          </div>
          <div className="arch-demo-sse-panel">
            {[
              'data: {"type":"content_block_delta","delta":{"text":"I\'ll"}}',
              'data: {"type":"content_block_delta","delta":{"text":" search"}}',
              'data: {"type":"content_block_delta","delta":{"text":" for"}}',
              'data: {"type":"content_block_delta","delta":{"text":" TODOs"}}',
              'data: {"type":"content_block_delta","delta":{"text":" in"}}',
            ].map((line, i) => (
              <div key={line} className="arch-demo-sse-line" style={{ animationDelay: `${900 + 180 * i}ms` }}>
                {line}
              </div>
            ))}
          </div>
        </div>
      );
    case 6:
      return (
        <div className="arch-demo-token-parse">
          <div className="arch-demo-token-raw">
            <div className="arch-demo-token-label">Raw tokens:</div>
            <div className="arch-demo-token-raw-line">I&apos;ll search for `TODO` comments in **src/**</div>
          </div>
          <div className="arch-demo-token-rendered">
            <div className="arch-demo-token-label">Rendered:</div>
            <div className="arch-demo-token-rendered-line">
              <span>I&apos;ll search for </span>
              <span className="arch-demo-token-highlight">TODO</span>
              <span> comments in </span>
              <strong>src/</strong>
            </div>
          </div>
        </div>
      );
    case 7:
      return (
        <div className="arch-demo-tool-detect">
          <div className="arch-demo-tool-flow">
            <span className="arch-demo-tool-flow-lead">If</span>
            <span className="arch-inline-code">tool_use</span>
            <span className="arch-demo-tool-flow-lead">blocks found:</span>
            <span className="arch-inline-code">findToolByName()</span>
            <span className="arch-demo-tool-arrow">→</span>
            <span className="arch-inline-code">canUseTool()</span>
            <span className="arch-demo-tool-arrow">→</span>
            <span className="arch-demo-tool-flow-lead">execute</span>
          </div>
          <div className="arch-demo-tool-panel">
            <div className="arch-demo-tool-text">I&apos;ll search for TODO comments...</div>
            <div className="arch-demo-tool-text">Let me use the bash tool to find them.</div>
            <div className="arch-demo-tool-use-box">
              <div>
                <span className="arch-demo-tool-key">tool_use</span>
                <span className="arch-demo-tool-punc">:</span>
              </div>
              <div>
                &nbsp;&nbsp;
                <span className="arch-demo-tool-key">name</span>
                <span className="arch-demo-tool-punc">:</span>{" "}
                <span className="arch-demo-tool-string">&quot;bash&quot;</span>
              </div>
              <div>
                &nbsp;&nbsp;
                <span className="arch-demo-tool-key">input</span>
                <span className="arch-demo-tool-punc">:</span>{" "}
                <span className="arch-demo-tool-string">&quot;grep -r TODO src/&quot;</span>
              </div>
            </div>
            <div className="arch-demo-tool-permission">Permission check: allowed (pre-approved pattern)</div>
          </div>
        </div>
      );
    case 8:
      return (
        <div className="arch-demo-loop-exec">
          <div className="arch-demo-loop-console">
            <div className="arch-demo-loop-command">
              <span className="arch-demo-prompt">$</span>
              <span>grep -r &quot;TODO&quot; src/</span>
            </div>
            <div className="arch-demo-loop-output">src/query.ts:42: // TODO: add retry logic</div>
            <div className="arch-demo-loop-output">src/tools.ts:108: // TODO: validate input</div>
            <div className="arch-demo-loop-output">... 14 more results</div>
          </div>
          <div className="arch-demo-loop-return">
            <span className="arch-demo-loop-back">↻ Loop back to API</span>
            <span className="arch-demo-loop-iter">Iteration 2</span>
          </div>
        </div>
      );
    case 9:
      return (
        <div className="arch-demo-render">
          <div className="arch-demo-render-line long" />
          <div className="arch-demo-render-line mid" />
          <div className="arch-demo-render-line short" />
          <div className="arch-demo-render-card">Tool summary card</div>
        </div>
      );
    case 10:
      return (
        <div className="arch-demo-hooks-grid">
          {[
            { icon: "📦", title: "Auto-compact", body: "Context within limits - skipped" },
            { icon: "🧠", title: "Memory", body: "Extracted: TODO tracking pattern", active: true },
            { icon: "💭", title: "Dream mode", body: "Not enabled - skipped" },
          ].map((card, i) => (
            <div
              key={card.title}
              className={`arch-demo-hook-card${card.active ? " active" : ""}`}
              style={{ animationDelay: `${180 * i}ms` }}
            >
              <div className="arch-demo-hook-icon">{card.icon}</div>
              <div className="arch-demo-hook-title">{card.title}</div>
              <div className="arch-demo-hook-body">{card.body}</div>
              {card.active ? <div className="arch-demo-hook-dot" /> : null}
            </div>
          ))}
        </div>
      );
    case 11:
      return (
        <div className="arch-demo-await-terminal-wrap">
          <div className="arch-demo-await-terminal">
            <div className="arch-demo-terminal-head">
              <span className="arch-demo-dot" />
              <span>claude-code</span>
            </div>
            <div className="arch-demo-await-prompt-line mono">
              <span className="arch-demo-prompt">$</span>
              <span className="arch-demo-await-caret" />
            </div>
          </div>
          <div className="arch-demo-await-caption">The loop waits for your next message</div>
        </div>
      );
    default:
      return <pre className="arch-demo-code">{step.code}</pre>;
  }
}

function PageNav() {
  const [active, setActive] = useState(NAV_ITEMS[0].id);
  useEffect(() => {
    let observer: IntersectionObserver | null = null;
    let raf = 0;
    const attach = () => {
      const nodes = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean) as HTMLElement[];
      if (!nodes.length) {
        raf = window.requestAnimationFrame(attach);
        return;
      }
      observer = new IntersectionObserver(
        (entries) => {
          const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
          if (hit?.target.id) setActive(hit.target.id);
        },
        { rootMargin: "-20% 0px -55% 0px", threshold: [0.1, 0.25, 0.45, 0.7] },
      );
      nodes.forEach((n) => observer?.observe(n));
    };
    attach();
    return () => {
      if (raf) cancelAnimationFrame(raf);
      observer?.disconnect();
    };
  }, []);
  return (
    <nav className="sim-page-nav" aria-label="页面版块导航">
      <div className="sim-page-nav-shell">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`sim-page-nav-item${active === item.id ? " active" : ""}`}
            onClick={() => document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth", block: "start" })}
          >
            <span className="sim-page-nav-text">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}

export default function ClaudeSimulator() {
  const [step, setStep] = useState(0);
  const [started, setStarted] = useState(false);
  const [typed, setTyped] = useState(false);
  const [selected, setSelected] = useState<SimMessage | null>(null);
  const [donate, setDonate] = useState(false);
  const seqRef = useRef<HTMLDivElement>(null);
  const termRef = useRef<HTMLDivElement>(null);

  const current = STEPS[step];
  const visibleMessages = useMemo(
    () => STEPS.slice(0, step + 1).flatMap((s, i) => (i !== 0 || typed ? s.messages : [])),
    [step, typed],
  );
  const visibleSteps = useMemo(() => STEPS.slice(0, step + 1), [step]);

  useEffect(() => {
    const el = seqRef.current;
    if (el && el.scrollHeight > el.clientHeight + 1) el.scrollTop = el.scrollHeight;
  }, [visibleMessages.length]);

  useEffect(() => {
    const el = termRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [visibleSteps.length, typed, started]);

  const atStart = step === 0;
  const atEnd = step === STEPS.length - 1;
  const typing = atStart && started && !typed;
  const primaryLabel = started ? (typing ? "进行中" : atStart ? "下一步" : atEnd ? "完成" : "下一步") : "开始";

  const onPrimary = () => {
    if (!started) {
      setStarted(true);
      return;
    }
    if (!typing) setStep((n) => Math.min(STEPS.length - 1, n + 1));
  };

  const selectedPayloads = selected
    ? STEPS.flatMap((s) => s.payloads).filter((p) => p.messageId === selected.id)
    : [];

  const [loopIdx, setLoopIdx] = useState(7);
  const [loopTick, setLoopTick] = useState(0);
  const loopStep = LOOP_STEPS[loopIdx];
  const timelineRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [arc, setArc] = useState<{ x5: number; x8: number } | null>(null);

  const goLoop = useCallback((next: number) => {
    setLoopIdx(next);
    setLoopTick((n) => n + 1);
  }, []);

  useEffect(() => {
    const measure = () => {
      const box = timelineRef.current?.getBoundingClientRect();
      const s5 = stepRefs.current[4]?.getBoundingClientRect();
      const s8 = stepRefs.current[7]?.getBoundingClientRect();
      if (!box || !s5 || !s8) return;
      setArc({ x5: s5.left - box.left + s5.width / 2, x8: s8.left - box.left + s8.width / 2 });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const [toolName, setToolName] = useState<string | null>(null);
  const selectedTool = useMemo(() => {
    if (!toolName) return null;
    for (const cat of TOOL_CATS) {
      const found = cat.tools.find((t) => t.name === toolName);
      if (found) return { cat: cat.category, tool: found };
    }
    return null;
  }, [toolName]);

  const [cmdPick, setCmdPick] = useState<{ cat: string; name: string } | null>(null);
  const selectedCmd = useMemo(() => {
    if (!cmdPick) return null;
    const cat = CMD_CATS.find((c) => c.category === cmdPick.cat);
    return cat?.commands.find((c) => c.name === cmdPick.name) || null;
  }, [cmdPick]);

  const [featureName, setFeatureName] = useState<string | null>(null);
  const selectedFeature = FEATURES.find((f) => f.name === featureName) || null;

  useEffect(() => {
    if (!selected && !donate) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelected(null);
        setDonate(false);
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [selected, donate]);

  return (
    <div style={{ background: "#E8F2F8" }} className="min-h-[calc(100vh-64px)]">
      <PageNav />
      <section id="sim-section-top" className="arch-sim-shell sim-has-site-header px-4 py-10 md:px-8">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-6">
            <Link
              href="/learn-claude-code"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#1C1C1C]/20 px-3 py-1.5 text-xs font-semibold text-[#1C1C1C]/60 transition-colors hover:border-[#1C1C1C]/40 hover:text-[#1C1C1C]"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              返回 Claude Code 专题
            </Link>
          </div>
          <div className="mb-8">
            <h1
              style={{ fontFamily: "'AlimamaShuHeiTi', sans-serif" }}
              className="mb-2 text-3xl font-black text-[#1C1C1C] md:text-4xl"
            >
              Claude Code 模拟器
            </h1>
            <p className="max-w-2xl text-sm font-semibold text-[#1C1C1C]/55">
              基于 Claude Code 源码，模拟一次完整的 Agent loop 工作流。左侧序列图追踪每次消息流转，
              右侧终端完整回放整个交互历史。点击任意消息块可查看完整 prompt / JSON payload。
            </p>
          </div>

          <div className="arch-sim-layout" style={{ position: "relative" }}>
            <button
              type="button"
              className="sim-donation-btn"
              style={{ position: "absolute", bottom: -20, left: "52.5%", transform: "translate(-50%, 100%)", zIndex: 10 }}
              onClick={() => setDonate(true)}
              aria-label="赞赏作者"
            >
              <svg viewBox="0 0 1024 1024" width="30" height="30" aria-hidden>
                <path
                  d="M512.256 68.608A445.1328 445.1328 0 1 0 957.44 513.7408a445.44 445.44 0 0 0-445.184-445.1328z m0 839.0656A393.9328 393.9328 0 1 1 906.24 513.7408a394.24 394.24 0 0 1-393.984 393.9328z"
                  fill="#ffffff"
                />
                <path
                  d="M688.5888 345.2928h-43.8784l13.9776-22.7328a20.48 20.48 0 0 0-34.9184-21.4016l-26.112 42.5984c-0.3072 0.512-0.512 1.0752-0.768 1.5872h-62.0032V300.544a20.48 20.48 0 0 0-40.96 0v44.7488H441.5488a2.8672 2.8672 0 0 0 0-0.4096l-29.7472-41.984a20.48 20.48 0 1 0-33.3824 23.7056l13.2608 18.688h-44.8512a20.48 20.48 0 0 0-20.48 20.48v62.9248a20.48 20.48 0 0 0 40.96 0v-42.4448h300.8v44.4416a20.48 20.48 0 0 0 40.96 0V365.7728a20.48 20.48 0 0 0-20.48-20.48z"
                  fill="#ffffff"
                />
                <path
                  d="M601.2416 511.4368a20.48 20.48 0 0 0 20.48-20.48V427.8784a20.48 20.48 0 0 0-20.48-20.48H425.216a20.48 20.48 0 0 0-20.48 20.48v63.0784a20.48 20.48 0 0 0 20.48 20.48zM445.696 448.3584h135.0656v22.1184H445.696zM379.6992 552.2432v81.152a20.48 20.48 0 1 0 40.96 0v-60.672h185.8048v60.672a20.48 20.48 0 0 0 40.96 0v-81.152a20.48 20.48 0 0 0-20.48-20.48H400.1792a20.48 20.48 0 0 0-20.48 20.48z"
                  fill="#ffffff"
                />
                <path
                  d="M669.44 674.2016L550.5536 629.76a20.48 20.48 0 0 0-21.4528 4.6592 65.28 65.28 0 0 0 5.12-33.6896l-40.3968 6.7584v-0.6144a33.6384 33.6384 0 0 1-9.5232 23.1424c-11.52 13.6192-44.0832 37.376-133.12 43.4176a20.48 20.48 0 0 0 1.3824 40.96h1.3824c81.3056-5.5296 136.2944-25.6 163.4816-60.2624a92.16 92.16 0 0 0 5.7344-8.192 20.48 20.48 0 0 0 13.056 22.3232l119.1424 44.3392a20.48 20.48 0 1 0 14.2848-38.4z"
                  fill="#ffffff"
                />
              </svg>
            </button>

            <section className="arch-sim-card sim-seq-card">
              <div className="seq-frame" style={{ height: 680 }}>
                <div className="seq-actors-bar">
                  {LANES.map((lane) => {
                    const Icon = ACTOR_ICON[lane];
                    return (
                      <div key={lane} className={`seq-actor seq-actor--${lane}`} style={{ left: `${LANE_PCT[lane]}%` }}>
                        <span className="seq-actor-label">{LANE_TITLE[lane]}</span>
                        <Icon className="seq-actor-icon" />
                      </div>
                    );
                  })}
                </div>
                <div className="seq-scroll" ref={seqRef}>
                  <SequenceDiagram messages={visibleMessages} onSelect={setSelected} />
                </div>
              </div>
            </section>

            <div className="sim-cli-panel">
              <div className="sim-cli-window">
                <div className="sim-cli-titlebar">
                  <div className="sim-cli-dots">
                    <span className="sim-cli-dot sim-dot-red" />
                    <span className="sim-cli-dot sim-dot-yellow" />
                    <span className="sim-cli-dot sim-dot-green" />
                  </div>
                  <span className="sim-cli-session-name">claude — {SCENARIO.slug}</span>
                  <span className="sim-cli-step-badge">
                    {step + 1}/{STEPS.length}
                  </span>
                </div>
                <div className="sim-cli-history" ref={termRef}>
                  <WelcomeScreen />
                  {started ? (
                    <TypedPrompt text={SCENARIO.prompt} statusText="esc to interrupt" onComplete={() => setTyped(true)} />
                  ) : null}
                  {visibleSteps.slice(1).map((s, i, arr) => {
                    const last = i === arr.length - 1;
                    return (
                      <div key={s.id} className="cli-step-chunk">
                        {s.terminal
                          .filter((item) => last || item.kind !== "thinking")
                          .map((item, n) => (
                            <TerminalItemView key={`${s.id}-${n}`} item={item} />
                          ))}
                      </div>
                    );
                  })}
                </div>
                <div className="sim-cli-input-bar">
                  <span className="sim-input-prompt">&gt;</span>
                  {atEnd && started ? (
                    <span className="sim-cli-cursor" aria-hidden />
                  ) : (
                    <span className="sim-input-placeholder">等待下一步…</span>
                  )}
                </div>
                <div className="sim-cli-nav">
                  <div className="sim-nav-step-info">
                    <span className="sim-nav-kicker">{current.kicker}</span>
                    <span className="sim-nav-title">{current.title}</span>
                  </div>
                  <div className="sim-nav-right">
                    <div className="sim-step-track">
                      {STEPS.map((s, i) => (
                        <button
                          key={s.id}
                          type="button"
                          className={`sim-step-node${i < step ? " done" : i === step ? " active" : ""}`}
                          onClick={() => setStep(i)}
                          title={`${s.kicker}: ${s.title}`}
                        />
                      ))}
                    </div>
                    <div className="sim-nav-btns">
                      <button
                        type="button"
                        className="sim-nav-btn"
                        onClick={() => setStep((n) => Math.max(0, n - 1))}
                        disabled={atStart}
                      >
                        <ChevronLeft className="h-4 w-4" />
                        上一步
                      </button>
                      <button
                        type="button"
                        className="sim-nav-btn"
                        onClick={() => {
                          setStep(0);
                          setStarted(false);
                          setTyped(false);
                        }}
                      >
                        <ReplayIcon className="h-4 w-4" />
                        重播
                      </button>
                      <button
                        type="button"
                        className="sim-nav-btn primary"
                        onClick={onPrimary}
                        disabled={typing || (started && atEnd)}
                      >
                        {!started || typing ? <PlayIcon className="h-4 w-4" /> : <span className="text-sm">→</span>}
                        {primaryLabel}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="arch-page arch-page-no-hero arch-page-embedded-sim">
        <section id="arch-section-1" className="arch-section">
          <div className="arch-section-inner">
            <div className="arch-section-label">01</div>
            <h2 className="arch-section-title">
              Agent 循环 <span className="arch-title-en">(The Agent Loop)</span>
            </h2>
            <p className="arch-section-subtitle">从键盘按下到渲染响应，逐步穿越源码。</p>
            <div className="arch-timeline" ref={timelineRef}>
              {LOOP_STEPS.map((s, i) => (
                <button
                  key={s.num}
                  ref={(el) => {
                    stepRefs.current[i] = el;
                  }}
                  type="button"
                  className={`arch-timeline-step${loopIdx === i ? " active" : ""}`}
                  onClick={() => goLoop(i)}
                >
                  <span className="arch-timeline-circle">{s.num}</span>
                  <span className="arch-timeline-name">{s.name}</span>
                </button>
              ))}
              {arc ? (
                <svg className="arch-loop-arc-svg" aria-hidden>
                  <path
                    d={[
                      `M ${arc.x8} 62`,
                      `L ${arc.x8} 112`,
                      `Q ${arc.x8} 128 ${arc.x8 - 16} 128`,
                      `L ${arc.x5 + 16} 128`,
                      `Q ${arc.x5} 128 ${arc.x5} 112`,
                      `L ${arc.x5} 62`,
                    ].join(" ")}
                    fill="none"
                    stroke="rgba(217,119,87,0.45)"
                    strokeWidth="1.5"
                    strokeDasharray="6 4"
                  />
                  <circle r="4" fill="#d97757" className="arch-arc-dot">
                    <animateMotion
                      dur="2.4s"
                      repeatCount="indefinite"
                      path={[
                        `M ${arc.x8} 62`,
                        `L ${arc.x8} 112`,
                        `Q ${arc.x8} 128 ${arc.x8 - 16} 128`,
                        `L ${arc.x5 + 16} 128`,
                        `Q ${arc.x5} 128 ${arc.x5} 112`,
                        `L ${arc.x5} 62`,
                      ].join(" ")}
                    />
                  </circle>
                </svg>
              ) : null}
            </div>
            <div className="arch-step-player">
              <div className="arch-step-detail">
                <div className="arch-step-detail-header">
                  <div className="arch-step-title-wrap">
                    <span className="arch-step-num">{loopStep.num}</span>
                    <div>
                      <div className="arch-step-detail-title">{loopStep.title}</div>
                    </div>
                  </div>
                  <a href="#" className="arch-step-file" onClick={(e) => e.preventDefault()} title="源文件路径">
                    ↗ {loopStep.file}
                  </a>
                </div>
                <p className="arch-step-summary">{renderInline(loopStep.headline)}</p>
                <div className="arch-step-visual-shell">
                  <div className="arch-step-visual-frame">
                    <LoopVisual key={`${loopStep.num}-${loopTick}`} step={loopStep} />
                  </div>
                </div>
                <div className="arch-step-explanation-bar">
                  <p className="arch-step-explanation">
                    {loopStep.summary} {loopStep.explanation}
                  </p>
                </div>
              </div>
              <div className="arch-step-controls">
                <div className="arch-step-controls-left">
                  <button
                    type="button"
                    className="arch-step-nav-btn"
                    onClick={() => goLoop(Math.max(0, loopIdx - 1))}
                    disabled={loopIdx === 0}
                    aria-label="上一步"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    className="arch-step-nav-btn"
                    onClick={() => goLoop(Math.min(LOOP_STEPS.length - 1, loopIdx + 1))}
                    disabled={loopIdx === LOOP_STEPS.length - 1}
                    aria-label="下一步"
                  >
                    ›
                  </button>
                </div>
                <div className="arch-step-progress">
                  {loopStep.num} / {LOOP_STEPS.length}
                </div>
                <div className="arch-step-manual-hint">点击上方步骤切换内容</div>
              </div>
            </div>
          </div>
        </section>

        <section id="arch-section-3" className="arch-section">
          <div className="arch-section-inner">
            <div className="arch-section-label">03</div>
            <h2 className="arch-section-title">
              工具系统 <span className="arch-title-en">(Tool System)</span>
            </h2>
            <div className="arch-tools-topline">
              <p className="arch-section-subtitle arch-tools-subtitle">Claude Code 可调用的每个内置工具，按职能分类。</p>
              <p className="arch-tools-hint">🔒 表示实验性/特性门控工具</p>
            </div>
            <div className="arch-tools-grid">
              {TOOL_CATS.map((cat) => (
                <div key={cat.category} className="arch-tools-category">
                  <div className="arch-tools-cat-header">
                    <span className="arch-tools-cat-name">{cat.category}</span>
                    <span className="arch-tools-cat-count">{cat.tools.length} 个工具</span>
                  </div>
                  <div className="arch-tools-list">
                    {cat.tools.map((tool) => (
                      <button
                        key={tool.name}
                        type="button"
                        className={`arch-tool-badge${tool.experimental ? " experimental" : ""}${
                          toolName === tool.name ? " selected" : ""
                        }`}
                        onClick={() => setToolName((n) => (n === tool.name ? null : tool.name))}
                      >
                        <span>{tool.name}</span>
                        {tool.experimental ? <span className="arch-tool-lock">🔒</span> : null}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            {selectedTool ? (
              <div className="arch-tool-detail-card">
                <div className="arch-tool-detail-header">
                  <div>
                    <div className="arch-tool-detail-name">
                      {selectedTool.tool.name}
                      {selectedTool.tool.experimental ? <span className="arch-tool-detail-lock">🔒</span> : null}
                    </div>
                    <div className="arch-tool-detail-meta">
                      <span>{selectedTool.cat}</span>
                      <span className="arch-tool-detail-dot">•</span>
                      <span>{TOOL_TUTORIALS[selectedTool.tool.name] ? "源码拆解已收录" : "尚未单独拆解"}</span>
                    </div>
                  </div>
                  <button type="button" className="arch-tool-detail-close" aria-label="关闭工具介绍" onClick={() => setToolName(null)}>
                    ×
                  </button>
                </div>
                <p className="arch-tool-detail-summary">
                  {TOOL_TUTORIALS[selectedTool.tool.name]?.summary ||
                    `这个工具属于「${selectedTool.cat}」分类。${FALLBACK_TOOL}`}
                </p>
                <Link
                  href={TOOL_TUTORIALS[selectedTool.tool.name]?.href || "/learn-claude-code/tutorials/cc6"}
                  className="arch-tool-detail-link"
                >
                  查看完整教程
                </Link>
              </div>
            ) : null}
          </div>
        </section>

        <section id="arch-section-4" className="arch-section">
          <div className="arch-section-inner">
            <div className="arch-section-label">04</div>
            <h2 className="arch-section-title">
              命令目录 <span className="arch-title-en">(Command Catalog)</span>
            </h2>
            <p className="arch-section-subtitle">Claude Code 中所有可用的 slash 命令，按职能分类。</p>
            <div className="arch-commands-grid">
              {CMD_CATS.map((cat) => (
                <div key={cat.category} className="arch-commands-category">
                  <div className="arch-commands-cat-header">
                    <span className="arch-commands-cat-bar" />
                    <span className="arch-commands-cat-name">{cat.category}</span>
                    <span className="arch-commands-cat-count">{cat.commands.length}</span>
                  </div>
                  <div className="arch-commands-list">
                    {cat.commands.map((cmd) => (
                      <button
                        key={cmd.name}
                        type="button"
                        className={`arch-command-tag${cmd.experimental ? " experimental" : ""}${
                          cmdPick?.name === cmd.name && cmdPick.cat === cat.category ? " active" : ""
                        }`}
                        onClick={() =>
                          setCmdPick((p) => (p?.name === cmd.name && p.cat === cat.category ? null : { cat: cat.category, name: cmd.name }))
                        }
                      >
                        {cmd.name}
                        {cmd.experimental ? <span className="arch-cmd-lock">🔒</span> : null}
                      </button>
                    ))}
                  </div>
                  {cmdPick?.cat === cat.category && selectedCmd ? (
                    <div className="arch-command-detail-card">
                      <div className="arch-command-detail-header">
                        <div className="arch-command-detail-title-row">
                          <span className="arch-command-detail-title">{selectedCmd.name}</span>
                          {selectedCmd.experimental ? <span className="arch-command-detail-badge">实验性</span> : null}
                        </div>
                        <button type="button" className="arch-command-detail-close" onClick={() => setCmdPick(null)}>
                          ×
                        </button>
                      </div>
                      <p className="arch-command-detail-summary">{selectedCmd.summary || FALLBACK_CMD}</p>
                      <div className="arch-command-detail-meta">
                        <span>{cat.category}</span>
                        <span className="arch-command-detail-dot">•</span>
                        <span>{selectedCmd.source || "Claude Code 源码"}</span>
                      </div>
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="arch-section-5" className="arch-section">
          <div className="arch-section-inner">
            <div className="arch-section-label">05</div>
            <h2 className="arch-section-title">
              隐藏功能 <span className="arch-title-en">(Hidden Features)</span>
            </h2>
            <p className="arch-section-subtitle">
              已在代码中实现但尚未公开发布的功能：特性标记控制、环境变量门控，或仅被注释。
            </p>
            <div className="arch-features-grid">
              {FEATURES.map((feat) => (
                <button
                  key={feat.name}
                  type="button"
                  className={`arch-feature-card${featureName === feat.name ? " active" : ""}`}
                  onClick={() => setFeatureName((n) => (n === feat.name ? null : feat.name))}
                >
                  <div className="arch-feature-card-header">
                    <span className="arch-feature-name">{feat.name}</span>
                    <span className="arch-feature-gear">✦</span>
                  </div>
                  <p className="arch-feature-desc">{feat.desc}</p>
                </button>
              ))}
            </div>
            {selectedFeature ? (
              <div className="arch-feature-detail">
                <div className="arch-feature-detail-header">
                  <div className="arch-feature-detail-title">{selectedFeature.name}</div>
                  <button type="button" className="arch-feature-close" onClick={() => setFeatureName(null)}>
                    ×
                  </button>
                </div>
                <p className="arch-feature-detail-desc">{selectedFeature.desc}</p>
                <div className="arch-feature-section-label">工作原理</div>
                <p className="arch-feature-detail-body">{selectedFeature.howItWorks}</p>
                <div className="arch-feature-section-label">如何启用</div>
                <p className="arch-feature-detail-body">{selectedFeature.activation}</p>
                <div className="arch-feature-files">
                  {selectedFeature.files.map((file) => (
                    <span key={file} className="arch-feature-file-tag">
                      {file}
                    </span>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </section>

        <div className="arch-footer">基于 Claude Code 真实源码分析 · 数据可能随版本更新而变化</div>
      </div>

      {donate ? (
        <div className="modal-overlay" onClick={() => setDonate(false)}>
          <div className="sim-donation-modal" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close" aria-label="关闭" onClick={() => setDonate(false)}>
              ×
            </button>
            <p className="sim-donation-tip">感谢您的赞赏，给作者加个鸡腿，把内容做得更好 🍗</p>
            <img src="/images/zanshang.jpg" alt="赞赏码" className="sim-donation-img" />
          </div>
        </div>
      ) : null}

      {selected ? (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="arch-sim-modal" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close" aria-label="关闭" onClick={() => setSelected(null)}>
              ×
            </button>
            <div className="arch-sim-modal-scroll">
              <div className="arch-sim-modal-head">
                <span
                  className="seq-label-badge seq-modal-lane-badge"
                  style={{ background: `${LANE_COLOR[selected.from]}1a`, color: LANE_COLOR[selected.from] }}
                >
                  {LANE_TITLE[selected.from]}
                </span>
                <h3>{selectedPayloads[0]?.detailTitle || selected.title}</h3>
              </div>
              <div className="arch-sim-modal-body">
                {(selectedPayloads.length ? selectedPayloads : [{ label: selected.summary, partType: "prose", content: selected.summary }]).map(
                  (part, i) => (
                    <div key={i} className={`detail-part detail-part--${part.partType}`}>
                      <div className="detail-part-label">{part.label}</div>
                      {part.partType === "json" ? (
                        <pre className="detail-part-content detail-part-content--json">{part.content}</pre>
                      ) : part.partType === "code_snippet" ? (
                        <div className="detail-part-content detail-part-content--code-snippet">
                          <pre>{part.content}</pre>
                        </div>
                      ) : (
                        <div className="detail-part-content detail-part-content--prose">{highlightProse(part.content)}</div>
                      )}
                    </div>
                  ),
                )}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
