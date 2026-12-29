import site from "./site";

// Projects the stack points at. Eru, Kapso, Radius and Real Role aren't in site.projects.
const P = {
  eru: { title: "Eru", note: "Local-first notes for AI apps", url: "https://github.com/jkaral/eru" },
  kapso: { title: "Kapso", note: "Leeroo-AI", url: "https://github.com/Leeroo-AI/kapso" },
  radius: { title: "Radius", note: "Agent chat and browser UI", url: "https://github.com/sandbox-technologies/radius" },
  role: { title: "Real Role", note: "Freshness score for job posts", url: "https://github.com/jkaral/real-role" },
};
const own = (title, note) => ({ title, note, url: site.projects.find((p) => p.title === title).links[0].url });
P.path = own("Pathology Foundation-Model Fusion", "Lung cancer classification");
P.ytc = own("Your Trusted Circle", "Group-safety platform");
P.mem = own("Memory Influence Debugger", "Agent memory tool");
P.web = own("Personal Website", "This site");

const known = Object.fromEntries(site.uses.groups.flatMap((g) => g.items).map((it) => [it.name, it]));
const item = (kind) => (name, role, projects, blurb, look = {}) => ({ ...known[name], ...look, name, kind, role, blurb, projects: projects.map((k) => P[k]) });
const lang = item("Languages"), fw = item("Frameworks");
// tools and hardware are plain tiles: just a name and what it's for
const plain = (kind) => (name, role, look = {}) => ({ ...known[name], ...look, name, kind, role });
const tool = plain("Tools"), gear = plain("Hardware");

export default [
  lang("Rust", "Systems & desktop", ["eru"], "Eru's whole engine is Rust: it reads Goodnotes, Notability and Obsidian notes, indexes them in SQLite, and answers AI apps on your own computer.", { line: "gear", color: "#C4622D" }),
  lang("Python", "Machine learning", ["path", "kapso"], "Built a pathology pipeline that runs 368,250 tiles through three foundation models. In Kapso, I added a leakage check for cross-validation splits and a pathology example.", { line: "terminal", color: "#3776AB" }),
  lang("TypeScript", "Web apps & APIs", ["ytc", "mem", "radius"], "The API behind Your Trusted Circle, the plan comparisons in the Memory Influence Debugger, and the agent chat and browser UI in Radius, from run timers and token counts to history menus and download times.", { line: "code", color: "#3178C6" }),
  lang("JavaScript", "Interactive web", ["web", "eru"], "Everything interactive on this site, from the string tracer to the group chat, plus Eru's website and demo scripts.", { line: "braces", color: "#C9A400" }),
  lang("CSS", "Styling & motion", ["web", "eru"], "All the layout, themes and motion on this site, written by hand without a framework.", { line: "brush", color: "#E0702B" }),
  fw("Tauri", "Desktop apps", ["eru"], "Wraps Eru's Rust engine in a desktop window with installers for Windows, macOS and Linux, and a tray icon on Windows and Mac.", { line: "window", color: "#24A5BD" }),
  fw("Next.js", "Full-stack web", ["web", "mem"], "Runs this site, where server components pull live data such as my GitHub activity, and the Memory Influence Debugger.", { line: "layers" }),
  fw("React", "Interfaces", ["web", "mem"], "The interactive parts of this site, and the side-by-side view of an agent's plans with and without memory.", { line: "layout", color: "#149ECA" }),
  fw("Node.js", "Backend", ["ytc"], "Runs check-in deadlines and alert escalation on the server, so an incident keeps moving even when phones disconnect.", { line: "hexagon", color: "#5FA04E" }),
  fw("PyTorch", "Deep learning", ["path"], "Attention-based multiple-instance learning that classifies seven lung adenocarcinoma growth patterns, reaching 0.874 macro-AUROC on held-out patients.", { line: "network", color: "#EE4C2C" }),
  tool("Grok Build", "Agentic coding", { line: "slash" }),
  tool("Claude Code", "Agentic coding"),
  tool("Codex", "Agentic coding"),
  tool("MCP", "AI integrations", { line: "plug" }),
  tool("Git", "Version control"),
  tool("VS Code", "Editor"),
  tool("Herdr", "Agent terminal"),
  tool("Obsidian", "Notes"),
  tool("Notion", "Workspace"),
  tool("Google Calendar", "Scheduling"),
  tool("YPT", "Study timer"),
  gear("Dell 15 (DC15250)", "Laptop"),
  gear("iPad (13th generation)", "Tablet"),
  gear("Sony WH-1000XM5", "Headphones"),
  gear("GoPro HERO7", "Action camera"),
];

// Shown on top of the tools: text on the left, the loop on the right (clockwise from the top)
export const factory = {
  title: "My agents hand work to each other",
  text: [
    "I run a software factory of coding agents. They talk through handoff files, so each one picks up where the last one stopped.",
    "They grade their own pull requests too. Once one merges, an agent marks whether it went in clean, needed fixes from other agents, or needed me. If a kind of work keeps needing me, its instructions get rewritten before the agents take on more of it.",
  ],
  center: "Me",
  steps: [
    { does: "Find", who: "Claude Code" },
    { does: "Build", who: "Grok Build" },
    { does: "Review", who: "Claude Code" },
    { does: "Grade", who: "Claude Code" },
  ],
};
