import { useState } from "react";
import { motion } from "framer-motion";
import {
  Brain, MessageSquare, Link, Globe, Bot,
  Code, Wind, FileCode, Server, Database, Monitor,
  FileText, Map, Users, RefreshCcw, TrendingUp,
  GitBranch, Zap, PenTool, Layout, Book, CheckSquare,
  Send, GitPullRequest, Box, Terminal, Settings,
  Sparkles, Cpu, Smartphone, Layers, Shield, LineChart
} from "lucide-react";

const CATEGORIES = [
  {
    id: "genai",
    title: "Generative & Agentic AI",
    color: "text-[#34d399]",
    badge: "border-[#34d399]/30 bg-[#34d399]/10 text-[#34d399]",
    desc: "Engineering autonomous multi-agent workflows, grounded RAG pipelines, and production LLM systems.",
    skills: [
      { name: "Generative AI", icon: Brain },
      { name: "LLMs", icon: MessageSquare },
      { name: "RAG & Grounded RAG", icon: Database },
      { name: "LangChain", icon: Link },
      { name: "LangGraph", icon: GitBranch },
      { name: "LangSmith", icon: Settings },
      { name: "Hugging Face", icon: Sparkles },
      { name: "Prompt Engineering", icon: Settings },
      { name: "Fine-Tuning", icon: Cpu },
      { name: "AI Agents", icon: Bot },
      { name: "Tool / Function Calling", icon: Terminal },
      { name: "Multi-Agent Systems", icon: Users },
      { name: "MCP (Model Context)", icon: Layers },
      { name: "RAGAS Evaluation", icon: CheckSquare },
    ],
  },
  {
    id: "ds",
    title: "Data Science & Machine Learning",
    color: "text-[#818cf8]",
    badge: "border-[#818cf8]/30 bg-[#818cf8]/10 text-[#818cf8]",
    desc: "Predictive modeling, deep learning architectures, computer vision, and statistical analysis.",
    skills: [
      { name: "Python", icon: FileCode },
      { name: "Machine Learning", icon: Brain },
      { name: "Deep Learning", icon: Cpu },
      { name: "NLP", icon: Globe },
      { name: "Transformers", icon: Sparkles },
      { name: "PyTorch", icon: Zap },
      { name: "TensorFlow", icon: Box },
      { name: "Computer Vision", icon: Monitor },
      { name: "NumPy", icon: Cpu },
      { name: "Pandas", icon: Layers },
      { name: "EDA & Preprocessing", icon: RefreshCcw },
      { name: "Data Visualization", icon: TrendingUp },
      { name: "Statistics", icon: LineChart },
    ],
  },
  {
    id: "fullstack",
    title: "Full-Stack, Graphics & Databases",
    color: "text-[#38bdf8]",
    badge: "border-[#38bdf8]/30 bg-[#38bdf8]/10 text-[#38bdf8]",
    desc: "Shipping multi-tenant SaaS, high-FPS WebGPU creative engines, and scalable APIs.",
    skills: [
      { name: "TypeScript", icon: FileCode },
      { name: "Next.js 16", icon: Code },
      { name: "React 19", icon: Code },
      { name: "FastAPI", icon: Server },
      { name: "Flask", icon: Server },
      { name: "Supabase", icon: Database },
      { name: "PostgreSQL (RLS)", icon: Database },
      { name: "MongoDB Atlas", icon: Database },
      { name: "Pinecone & ChromaDB", icon: Layers },
      { name: "MySQL / SQL", icon: Database },
      { name: "WebGPU / WebGL2", icon: Monitor },
      { name: "Three.js", icon: Box },
      { name: "Tailwind CSS v4", icon: Wind },
      { name: "REST APIs & Zod", icon: Send },
      { name: "WordPress / Elementor", icon: Layout },
      { name: "UI/UX & Mobile-First", icon: Smartphone },
    ],
  },
  {
    id: "tools",
    title: "AI Tooling, Ops & Product",
    color: "text-[#f59e0b]",
    badge: "border-[#f59e0b]/30 bg-[#f59e0b]/10 text-[#f59e0b]",
    desc: "Modern agentic dev environments, cloud deployment, automation, and product strategy.",
    skills: [
      { name: "Claude Code", icon: Terminal },
      { name: "Antigravity", icon: Sparkles },
      { name: "ChatGPT", icon: MessageSquare },
      { name: "Docker", icon: Box },
      { name: "Git & GitHub", icon: GitPullRequest },
      { name: "Vercel", icon: Zap },
      { name: "CrewAI & AutoGen", icon: Users },
      { name: "n8n / Make / Zapier", icon: GitBranch },
      { name: "Figma & Framer", icon: PenTool },
      { name: "Notion", icon: Book },
      { name: "Multi-Tenant RBAC", icon: Shield },
      { name: "PRDs & Roadmapping", icon: Map },
      { name: "User Research & KPIs", icon: FileText },
      { name: "Agile / Scrum", icon: RefreshCcw },
    ],
  },
];

const CORE_STACK = [
  "Python",
  "TypeScript",
  "Next.js 16",
  "React 19",
  "FastAPI",
  "LangGraph",
  "LangChain",
  "PyTorch",
  "Supabase",
  "PostgreSQL",
  "ChromaDB",
  "WebGPU",
  "Docker",
  "MCP",
];

export default function Skills() {
  const [activeId, setActiveId] = useState("all");

  const visibleCategories =
    activeId === "all" ? CATEGORIES : CATEGORIES.filter((c) => c.id === activeId);

  return (
    <section
      id="skills"
      className="py-16 sm:py-28 px-4 sm:px-8 relative border-t border-[#f4f3ef]/8"
    >
      <div className="max-w-[1160px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Architectural Index Rail */}
          <div className="lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#38bdf8] mb-3">
                02 / Capabilities
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#f4f3ef] leading-[1.08]">
                Technical <br className="hidden lg:block" />
                Stack.
              </h2>
              <p className="text-[14px] text-[#9a9891] mt-4 leading-relaxed">
                From agentic LLM orchestration and vector retrieval to multi-tenant Next.js SaaS and WebGPU rendering.
              </p>

              {/* Category Tabs */}
              <div className="mt-6 sm:mt-8 grid grid-cols-2 sm:flex sm:flex-wrap lg:flex-col gap-2">
                <button
                  onClick={() => setActiveId("all")}
                  className={`text-left font-mono-tech text-[11px] uppercase tracking-[0.14em] px-3.5 py-2 rounded-lg border transition-all cursor-pointer ${
                    activeId === "all"
                      ? "bg-gradient-to-r from-[#38bdf8] to-[#818cf8] text-[#050506] border-transparent font-semibold"
                      : "bg-[#0b0b0e] text-[#9a9891] border-[#f4f3ef]/10 hover:border-[#38bdf8]/40 hover:text-[#f4f3ef]"
                  }`}
                >
                  All Domains
                </button>
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveId(cat.id)}
                    className={`text-left font-mono-tech text-[11px] uppercase tracking-[0.12em] px-3.5 py-2 rounded-lg border transition-all cursor-pointer ${
                      activeId === cat.id
                        ? "bg-gradient-to-r from-[#38bdf8] to-[#818cf8] text-[#050506] border-transparent font-semibold"
                        : "bg-[#0b0b0e] text-[#9a9891] border-[#f4f3ef]/10 hover:border-[#38bdf8]/40 hover:text-[#f4f3ef]"
                    }`}
                  >
                    {cat.title.split(" & ")[0]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Content Column */}
          <div className="lg:col-span-9 space-y-8">
            {/* Core Stack Strip */}
            <div className="bg-[#0b0b0e] border border-[#f4f3ef]/10 rounded-2xl p-5">
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#9a9891] mb-3.5">
                Primary Production Stack
              </p>
              <div className="flex flex-wrap gap-2">
                {CORE_STACK.map((item) => (
                  <span
                    key={item}
                    className="font-mono-tech text-[12px] text-[#f4f3ef] bg-[#111116] border border-[#f4f3ef]/12 hover:border-[#38bdf8]/50 px-3 py-1.5 rounded-lg transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Domain Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {visibleCategories.map((cat, idx) => (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="bg-[#0b0b0e] border border-[#f4f3ef]/10 rounded-2xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h3 className="font-display text-lg font-bold text-[#f4f3ef] tracking-tight">
                        {cat.title}
                      </h3>
                      <span className={`font-mono-tech text-[10px] border px-2 py-0.5 rounded ${cat.badge}`}>
                        {cat.skills.length}
                      </span>
                    </div>
                    <p className="text-[13px] text-[#9a9891] leading-relaxed mb-5">
                      {cat.desc}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {cat.skills.map(({ name, icon: Icon }) => (
                        <span
                          key={name}
                          className="inline-flex items-center gap-1.5 text-[12px] text-[#f4f3ef]/85 bg-[#111116] border border-[#f4f3ef]/8 hover:border-[#f4f3ef]/25 px-2.5 py-1.5 rounded-lg transition-colors"
                        >
                          <Icon className={`w-3.5 h-3.5 ${cat.color} shrink-0`} />
                          <span>{name}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
