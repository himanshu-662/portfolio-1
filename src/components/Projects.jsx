import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Globe, Layers } from "lucide-react";

function GitHubIcon({ className = "w-4 h-4" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

const BASE_URL = import.meta.env.BASE_URL;

const PROJECTS = [
  {
    id: "dmsaiedu",
    title: "DMS AI EduTech Platform",
    category: "CREATIVE & WEB",
    year: "2026",
    featured: true,
    prioritySpan: true,
    description:
      "Flagship AI & engineering education platform delivering structured roadmaps, placement blueprints, AI tool directories, and mentorship to 2,000+ students.",
    tech: ["React", "AI Roadmaps", "B.Tech Guides", "EdTech"],
    img: BASE_URL + "dmsaiedu.png",
    liveUrl: "https://www.dmsaiedu.tech",
    domainLabel: "dmsaiedu.tech",
    accent: "from-[#f43f5e]/20 via-[#38bdf8]/10 to-transparent",
  },
  {
    id: "career-agent",
    title: "CareerAgent AI — Multi-Agent System",
    category: "AI & AGENTS",
    year: "2026",
    featured: true,
    description:
      "Multi-agent career intelligence platform orchestrating 7 autonomous agents with FastAPI SSE streaming, resume PDF parsing, quantitative match scoring, STAR bullets, and interview prep.",
    tech: ["FastAPI", "React", "Multi-Agent", "SSE Streaming", "Tailwind CSS"],
    img: BASE_URL + "career-agent.png",
    liveUrl: "https://career-agent-virid.vercel.app/",
    githubUrl: "https://github.com/himanshu-662/Multi-Agent-System",
    domainLabel: "career-agent-virid.vercel.app",
    accent: "from-[#38bdf8]/20 via-transparent to-transparent",
  },
  {
    id: "margam-chatbot",
    title: "Margam AI Advisory",
    category: "AI & AGENTS",
    year: "2026",
    featured: true,
    description:
      "Study-abroad advisory and RAG platform built with stateful LangGraph workflows, ChromaDB vector retrieval, and a FastAPI + React 19 interface.",
    tech: ["FastAPI", "React 19", "LangGraph", "ChromaDB", "Tailwind v4"],
    img: BASE_URL + "margam-chatbot.png",
    liveUrl: "https://margam-ai-chatbot.vercel.app",
    githubUrl: "https://github.com/himanshu-662/Margam-AI-Chatbot",
    domainLabel: "margam-ai-chatbot.vercel.app",
    accent: "from-[#34d399]/20 via-[#34d399]/5 to-transparent",
  },
  {
    id: "gameslot",
    title: "GameSlot",
    category: "FULL-STACK SAAS",
    year: "2026",
    featured: true,
    description:
      "Multi-tenant SaaS for gaming zones with branded /z/[slug] storefronts, PS5/PC/VR station booking, tournaments, RBAC, PostgreSQL RLS, and revenue analytics.",
    tech: ["Next.js 16", "TypeScript", "Supabase", "PostgreSQL RLS", "Three.js"],
    img: BASE_URL + "gameslot.png",
    liveUrl: "https://gamezone-phi-kohl.vercel.app",
    githubUrl: "https://github.com/himanshu-662/game_zone",
    domainLabel: "gamezone-phi-kohl.vercel.app",
    accent: "from-[#e5a93c]/25 via-[#e5a93c]/5 to-transparent",
  },
  {
    id: "emotion-reco",
    title: "EmotionReco — Multimodal Emotion AI",
    category: "AI & AGENTS",
    year: "2026",
    featured: true,
    description:
      "Multimodal emotion check-in and virtual assistant built with Django 4.2, fusing facial expressions (ViT) and vocal tone (wav2vec2) for emotion-aware recommendations and chat.",
    tech: ["Django 4.2", "ViT", "wav2vec2", "OpenCV", "Gemini"],
    img: BASE_URL + "emotion-reco.png",
    liveUrl: "https://emotionrecommendationsystem.vercel.app/",
    githubUrl: "https://github.com/himanshu-662/Enhancement_of_Virtual_Assistants_Through_Multimodal_AI_for_Emotion",
    domainLabel: "emotionrecommendationsystem.vercel.app",
    accent: "from-[#818cf8]/20 via-transparent to-transparent",
  },
  {
    id: "glyphora",
    title: "Glyphora",
    category: "CREATIVE & WEB",
    year: "2026",
    featured: false,
    description:
      "Browser-based creative studio that converts photos, videos, and webcam feeds into interactive, cursor-tracking ASCII portraits at 60 FPS using WebGPU and WebGL2.",
    tech: ["TypeScript", "WebGPU", "WebGL2", "Canvas 2D", "Sobel Edge"],
    img: BASE_URL + "glyphora.png",
    liveUrl: "https://glyphora-frontend.vercel.app",
    githubUrl: "https://github.com/himanshu-662/Glyphora",
    domainLabel: "glyphora-frontend.vercel.app",
    accent: "from-[#f4f3ef]/15 via-[#f4f3ef]/5 to-transparent",
  },
  {
    id: "internal-chatbot",
    title: "Enterprise RBAC Knowledge Chatbot",
    category: "AI & AGENTS",
    year: "2026",
    featured: false,
    description:
      "Multi-stage internal RAG system enforcing strict Role-Based Access Control (RBAC) at the retrieval layer with hybrid search, FlashRank reranking, ChromaDB, and Gemini.",
    tech: ["Python", "LangChain", "ChromaDB", "FlashRank", "RBAC RAG"],
    img: BASE_URL + "internal-chatbot.png",
    liveUrl: "https://chatbotforinternalteam-red.vercel.app/",
    githubUrl: "https://github.com/himanshu-662/Chatbot_for_Internal_Team",
    domainLabel: "chatbotforinternalteam-red.vercel.app",
    accent: "from-[#34d399]/18 via-transparent to-transparent",
  },
  {
    id: "dms-hrms",
    title: "DMS-HRMS Enterprise AI",
    category: "AI & AGENTS",
    year: "2026",
    featured: false,
    description:
      "Multi-tenant enterprise platform combining ML, NLP, RAG, Agentic AI workflows, MCP, and automated HR and payroll operations.",
    tech: ["LangChain", "LangGraph", "LangSmith", "MCP", "FastAPI"],
    img: BASE_URL + "DMS-HRMS.png",
    liveUrl: "https://dms-hrms.vercel.app/",
    githubUrl: "https://github.com/himanshu-662/DMS-HRMS",
    domainLabel: "dms-hrms.vercel.app",
  },
  {
    id: "7primee",
    title: "7 primee Store",
    category: "FULL-STACK SAAS",
    year: "2026",
    featured: false,
    description:
      "Mobile accessories storefront with category and device filtering, interactive finish swatches, quick-view specs, and slide-over checkout.",
    tech: ["TypeScript", "React", "Tailwind CSS", "E-Commerce UI"],
    img: BASE_URL + "7primee.png",
    liveUrl: "https://7primeestore.vercel.app",
    githubUrl: "https://github.com/himanshu-662/7_primee_store",
    domainLabel: "7primeestore.vercel.app",
    accent: "from-[#e5a93c]/20 via-transparent to-transparent",
  },
  {
    id: "taskmanager",
    title: "TaskManager",
    category: "FULL-STACK SAAS",
    year: "2026",
    featured: false,
    description:
      "Full-stack task management and team collaboration app built with FastAPI and MongoDB Atlas.",
    tech: ["FastAPI", "MongoDB Atlas", "JavaScript", "Vercel"],
    img: BASE_URL + "taskmanager.png",
    liveUrl: "https://task-manager-2-sigma.vercel.app/",
    githubUrl: "https://github.com/himanshu-662/Task-Manager-2",
    domainLabel: "task-manager-2-sigma.vercel.app",
    accent: "from-[#60a5fa]/20 via-transparent to-transparent",
  },
  {
    id: "margam-prod",
    title: "Margam AI Pre-Counsellor",
    category: "AI & AGENTS",
    year: "2025",
    featured: false,
    description:
      "Production AI-powered student assistant automating study-abroad guidance and delivering contextual recommendations through structured prompts and RAG pipelines.",
    tech: ["Python", "LangChain", "RAG Pipelines", "Prompt Engineering"],
    img: BASE_URL + "Margam-AI.png",
    liveUrl: "https://ai.yourmargam.com/",
    domainLabel: "ai.yourmargam.com",
  },
  {
    id: "techmentor",
    title: "TechMentor",
    category: "AI & AGENTS",
    year: "2026",
    featured: false,
    description:
      "Open-source platform for first-principles AI and data engineering, combining transparent ML pipelines, grounded RAG, and Socratic AI tutoring.",
    tech: ["Python", "Grounded RAG", "ML Pipelines", "Socratic AI"],
    img: BASE_URL + "techmentor.png",
    liveUrl: "https://github.com/himanshu-662/TechMentor",
    githubUrl: "https://github.com/himanshu-662/TechMentor",
    domainLabel: "github.com/himanshu-662/TechMentor",
    accent: "from-[#34d399]/18 via-transparent to-transparent",
    isRepoOnly: true,
  },
  {
    id: "study-funnel",
    title: "Study Abroad Acquisition Funnel",
    category: "CREATIVE & WEB",
    year: "2025",
    featured: false,
    description:
      "Student acquisition funnel built for lead conversion and fast study-abroad onboarding.",
    tech: ["WordPress", "Elementor", "UI/UX Design"],
    img: BASE_URL + "Margam-Wensite.png",
    liveUrl: "https://cyan-beaver-592842.hostingersite.com/",
    domainLabel: "margam-funnel",
  },
];

const CATEGORIES = ["ALL", "AI & AGENTS", "FULL-STACK SAAS", "CREATIVE & WEB"];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("ALL");

  const filteredProjects =
    activeCategory === "ALL"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const gridProjects =
    activeCategory === "ALL"
      ? filteredProjects.filter((p) => !p.featured)
      : filteredProjects;

  return (
    <section
      id="projects"
      className="py-16 sm:py-28 px-4 sm:px-8 relative border-t border-[#f4f3ef]/8"
    >
      <div className="max-w-[1160px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Architectural Index Rail */}
          <div className="lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#818cf8] mb-3">
                01 / Selected Work
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#f4f3ef] leading-[1.08]">
                Shipped <br className="hidden lg:block" />
                Systems.
              </h2>
              <p className="text-[14px] text-[#9a9891] mt-4 leading-relaxed">
                Live production deployments, multi-tenant SaaS platforms, agentic RAG pipelines, and creative WebGPU experiments.
              </p>

              {/* Category Filter Rail */}
              <div className="mt-6 sm:mt-8 grid grid-cols-2 sm:flex sm:flex-wrap lg:flex-col gap-2">
                {CATEGORIES.map((cat) => {
                  const active = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={`text-left font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.1em] sm:tracking-[0.14em] px-3 sm:px-3.5 py-2.5 sm:py-2 rounded-lg border transition-all cursor-pointer flex items-center justify-between gap-1.5 ${
                        active
                          ? "bg-gradient-to-r from-[#818cf8] to-[#38bdf8] text-[#050506] border-transparent font-semibold"
                          : "bg-[#0b0b0e] text-[#9a9891] border-[#f4f3ef]/10 hover:border-[#818cf8]/40 hover:text-[#f4f3ef]"
                      }`}
                    >
                      <span>{cat}</span>
                      <span className="text-[10px] opacity-60">
                        {cat === "ALL"
                          ? PROJECTS.length
                          : PROJECTS.filter((p) => p.category === cat).length}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Content Column */}
          <div className="lg:col-span-9 space-y-10">
            {/* Flagship Spotlight (Shown in ALL view) */}
            {activeCategory === "ALL" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {featuredProjects.map((project, idx) => (
                  <motion.article
                    key={project.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.08 }}
                    className={`group relative bg-[#0b0b0e] border border-[#f4f3ef]/12 hover:border-[#38bdf8]/50 rounded-2xl p-5 sm:p-6 flex flex-col justify-between transition-all duration-300 overflow-hidden ${
                      project.prioritySpan ? "md:col-span-2" : ""
                    }`}
                  >
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${project.accent} opacity-60 pointer-events-none`}
                    />

                    <div className="relative z-10">
                      {/* Hero Cover Screenshot */}
                      {project.img && (
                        <div className="aspect-[16/9] w-full rounded-xl overflow-hidden border border-[#f4f3ef]/10 bg-[#111116] mb-5">
                          <img
                            src={project.img}
                            alt={project.title}
                            loading="lazy"
                            className="w-full h-full object-cover object-top opacity-90 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-500"
                          />
                        </div>
                      )}

                      {/* Top Status & Domain Bar */}
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-wider text-[#34d399] bg-[#34d399]/10 border border-[#34d399]/25 px-2.5 py-1 rounded-full">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#34d399] animate-pulse" />
                          Live Production
                        </span>
                        <span className="font-mono-tech text-[11px] text-[#9a9891]">
                          {project.category} · {project.year}
                        </span>
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl font-bold text-[#f4f3ef] tracking-tight group-hover:text-[#38bdf8] transition-colors mb-3">
                        {project.title}
                      </h3>

                      <p className="text-[14px] text-[#9a9891] leading-relaxed mb-6">
                        {project.description}
                      </p>
                    </div>

                    <div className="relative z-10 pt-4 border-t border-[#f4f3ef]/8">
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="font-mono-tech text-[10px] text-[#f4f3ef]/80 bg-[#111116] border border-[#f4f3ef]/10 px-2.5 py-1 rounded-md"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2.5">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-wider text-[#050506] bg-gradient-to-r from-[#818cf8] to-[#34d399] hover:opacity-90 px-4 py-2 rounded-full font-semibold transition-opacity"
                        >
                          <Globe className="w-3.5 h-3.5" />
                          <span>Visit Live</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>

                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} GitHub`}
                            className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-wider text-[#9a9891] hover:text-[#f4f3ef] border border-[#f4f3ef]/12 hover:border-[#f4f3ef]/30 px-3.5 py-2 rounded-full transition-colors"
                          >
                            <GitHubIcon className="w-3.5 h-3.5" />
                            <span>Source</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            )}

            {/* Main Projects Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {gridProjects.map((project, idx) => (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: (idx % 4) * 0.06 }}
                  className="group bg-[#0b0b0e] border border-[#f4f3ef]/10 hover:border-[#818cf8]/45 rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300"
                >
                  <div>
                    {/* Visual Header: Either Local Screenshot or Architectural Browser Frame */}
                    <div className="h-44 w-full bg-[#111116] border-b border-[#f4f3ef]/8 relative overflow-hidden">
                      {project.img ? (
                        <img
                          src={project.img}
                          alt={project.title}
                          loading="lazy"
                          className="w-full h-full object-cover object-top opacity-85 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-500"
                        />
                      ) : (
                        <div
                          className={`w-full h-full p-5 flex flex-col justify-between bg-gradient-to-br ${
                            project.accent || "from-[#e5a93c]/15 to-transparent"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5">
                              <span className="w-2 h-2 rounded-full bg-[#f4f3ef]/20" />
                              <span className="w-2 h-2 rounded-full bg-[#f4f3ef]/20" />
                              <span className="w-2 h-2 rounded-full bg-[#f4f3ef]/20" />
                            </div>
                            <span className="font-mono-tech text-[10px] text-[#9a9891] bg-[#050506]/70 border border-[#f4f3ef]/10 px-2.5 py-0.5 rounded-full truncate max-w-[155px] sm:max-w-[220px]">
                              {project.domainLabel}
                            </span>
                          </div>

                          <div className="flex items-end justify-between">
                            <div className="flex items-center gap-2 text-[#f4f3ef]/50">
                              <Layers className="w-4 h-4 text-[#38bdf8]" />
                              <span className="font-mono-tech text-[11px] uppercase tracking-wider">
                                {project.category}
                              </span>
                            </div>
                            <span className="font-display text-3xl font-extrabold text-[#f4f3ef]/10 tracking-tighter select-none">
                              {project.year}
                            </span>
                          </div>
                        </div>
                      )}

                      {/* Live / Repo Pill */}
                      <div className="absolute top-3 left-3">
                        <span
                          className={`inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full backdrop-blur-md border ${
                            project.isRepoOnly
                              ? "text-[#e5a93c] bg-[#050506]/80 border-[#e5a93c]/30"
                              : "text-[#34d399] bg-[#050506]/80 border-[#34d399]/30"
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              project.isRepoOnly ? "bg-[#e5a93c]" : "bg-[#34d399]"
                            }`}
                          />
                          {project.isRepoOnly ? "Open Source" : "Live"}
                        </span>
                      </div>
                    </div>

                    {/* Body */}
                    <div className="p-5">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span
                          className={`font-mono-tech text-[10px] uppercase tracking-[0.14em] ${
                            project.category === "AI & AGENTS"
                              ? "text-[#34d399]"
                              : project.category === "FULL-STACK SAAS"
                              ? "text-[#38bdf8]"
                              : "text-[#f59e0b]"
                          }`}
                        >
                          {project.category}
                        </span>
                        <span className="font-mono-tech text-[11px] text-[#63615b]">
                          {project.year}
                        </span>
                      </div>

                      <h3 className="font-display text-lg font-bold text-[#f4f3ef] group-hover:text-[#38bdf8] transition-colors tracking-tight mb-2">
                        {project.title}
                      </h3>

                      <p className="text-[13.5px] text-[#9a9891] leading-relaxed line-clamp-3">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="px-5 pb-5 pt-3 border-t border-[#f4f3ef]/6 flex flex-col gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="font-mono-tech text-[10px] text-[#9a9891] bg-[#111116] border border-[#f4f3ef]/8 px-2 py-0.5 rounded"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-wider text-[#f4f3ef] hover:text-[#34d399] transition-colors"
                      >
                        <span>{project.isRepoOnly ? "View Repository" : "Open Live App"}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>

                      {project.githubUrl && !project.isRepoOnly && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} GitHub`}
                          className="p-1.5 rounded-lg text-[#9a9891] hover:text-[#f4f3ef] hover:bg-[#f4f3ef]/8 transition-colors"
                        >
                          <GitHubIcon className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
