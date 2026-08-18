export type ClaudeLesson = {
  slug: string;
  title: string;
  views: string;
};

export type ClaudeGroup = {
  id: string;
  title: string;
  items: ClaudeLesson[];
};

export const CLAUDE_GROUPS: ClaudeGroup[] = [
  {
    id: "学习-claude-code-使用",
    title: "学习 Claude Code 使用",
    items: [
      { slug: "cu1", title: "Claude Code 快速上手", views: "25,980" },
      { slug: "cu2", title: "Claude Code 常用命令", views: "14,138" },
      { slug: "cu3", title: "如何写好 CLAUDE.md", views: "10,252" },
      { slug: "cu4", title: "Claude Code 进阶使用经验分享", views: "9,924" },
    ],
  },
  {
    id: "快速入门",
    title: "快速入门",
    items: [
      { slug: "cc00", title: "Claude Code 源码学习大纲", views: "21,885" },
      { slug: "cc0", title: "学习 Claude Code 源码之前必看", views: "17,508" },
      { slug: "cc0b", title: "Claude Code 源码核心概念一览", views: "15,019" },
      { slug: "cc1", title: "Claude Code 到底是什么", views: "10,607" },
    ],
  },
  {
    id: "架构总览",
    title: "架构总览",
    items: [
      { slug: "cc3", title: "Claude Code 源码架构总览", views: "22,508" },
      { slug: "cc4", title: "Claude Code 启动流程", views: "10,097" },
      { slug: "cc20", title: "自己做一个 Claude Code 需要哪些模块", views: "8,770" },
    ],
  },
  {
    id: "核心机制",
    title: "核心机制",
    items: [
      { slug: "cc5", title: "Claude Code 核心引擎", views: "18,856" },
      { slug: "cc18", title: "Claude Code 的提示词工程", views: "12,775" },
      { slug: "cc6", title: "Tool 工具系统", views: "8,346" },
      { slug: "cc7", title: "Slash Commands 命令系统", views: "4,488" },
      { slug: "cc8", title: "上下文系统：Git、CLAUDE.md 与提示词", views: "7,129" },
      { slug: "cc8b", title: "上下文压缩管理", views: "9,085" },
      { slug: "cc13", title: "文件读写与编辑链路", views: "3,430" },
      { slug: "cc14", title: "Bash 工具为什么这么关键", views: "3,828" },
    ],
  },
  {
    id: "深入研究",
    title: "深入研究",
    items: [
      { slug: "cc9", title: "AppStateStore 状态管理", views: "4,074" },
      { slug: "cc10", title: "权限与安全机制", views: "2,945" },
      { slug: "cc15", title: "Plan Mode 在架构里的位置", views: "2,634" },
      { slug: "cc19", title: "Claude Code 的边界与局限", views: "2,443" },
    ],
  },
  {
    id: "扩展能力",
    title: "扩展能力",
    items: [
      { slug: "cc11", title: "MCP 与 LSP 集成", views: "4,653" },
      { slug: "cc12", title: "插件、Skills 与 Agent", views: "4,152" },
      { slug: "cc21", title: "Claude Code 的 Skills 系统", views: "3,089" },
      { slug: "cc16", title: "多 Agent 与子任务机制", views: "3,759" },
      { slug: "cc17", title: "远程会话与桥接能力", views: "2,341" },
    ],
  },
  {
    id: "tools-工具组",
    title: "Tools 工具组",
    items: [
      { slug: "ct1", title: "AgentTool：子 Agent 调度器", views: "7,786" },
      { slug: "ct2", title: "BashTool：Shell 执行器", views: "3,326" },
      { slug: "ct3", title: "FileReadTool：读取文件", views: "3,086" },
      { slug: "ct4", title: "FileEditTool：编辑文件", views: "2,023" },
      { slug: "ct5", title: "FileWriteTool：写入文件", views: "1,717" },
      { slug: "ct6", title: "GlobTool：查找文件", views: "1,875" },
      { slug: "ct7", title: "GrepTool：搜索内容", views: "1,746" },
      { slug: "ct8", title: "NotebookEditTool：编辑 Notebook", views: "1,375" },
      { slug: "ct9", title: "WebFetchTool：抓取网页", views: "2,430" },
      { slug: "ct10", title: "WebSearchTool：联网搜索", views: "2,025" },
      { slug: "ct11", title: "TodoWriteTool：待办清单", views: "1,515" },
      { slug: "ct12", title: "AskUserQuestionTool：向用户提问", views: "1,916" },
      { slug: "ct13", title: "SkillTool：执行 Skills", views: "2,516" },
      { slug: "ct14", title: "EnterPlanModeTool：进入 Plan Mode", views: "1,511" },
      { slug: "ct15", title: "ExitPlanModeTool：退出 Plan Mode", views: "1,271" },
      { slug: "ct16", title: "TaskCreateTool：创建任务", views: "1,597" },
      { slug: "ct17", title: "TaskGetTool：读取任务", views: "1,228" },
      { slug: "ct18", title: "TaskUpdateTool：更新任务", views: "1,090" },
      { slug: "ct19", title: "TaskListTool：列出任务", views: "1,217" },
      { slug: "ct20", title: "TaskStopTool：停止任务", views: "1,247" },
      { slug: "ct21", title: "TaskOutputTool：读取任务输出", views: "1,183" },
      { slug: "ct22", title: "SendMessageTool：Agent 通信", views: "1,290" },
      { slug: "ct23", title: "ListMcpResourcesTool：列出 MCP 资源", views: "1,186" },
      { slug: "ct24", title: "ReadMcpResourceTool：读取 MCP 资源", views: "1,093" },
      { slug: "ct25", title: "LSPTool：语言服务接入", views: "2,105" },
    ],
  },
];

export const CLAUDE_COLUMNS = [
  CLAUDE_GROUPS.slice(0, 3),
  CLAUDE_GROUPS.slice(3, 6),
  CLAUDE_GROUPS.slice(6),
];

export function findClaudeLesson(slug: string) {
  for (const group of CLAUDE_GROUPS) {
    const item = group.items.find((i) => i.slug === slug);
    if (item) return { ...item, group: group.title };
  }
  return null;
}
