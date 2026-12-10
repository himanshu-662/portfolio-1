import { motion } from "framer-motion";
import { ArrowUpRight, GraduationCap } from "lucide-react";

const EXPERIENCE = [
  {
    role: "Data Science & Generative AI Certification",
    company: "VCube Software Solutions",
    type: "6 Months",
    period: "Jun 2026 – Nov 2026",
    quote:
      "Completed an intensive 6-month program covering end-to-end Data Science, Machine Learning, Deep Learning, NLP, and Generative AI systems.",
    bullets: [
      {
        title: "Data Science & Machine Learning",
        body: "Built predictive models and analytical pipelines using Python, SQL, NumPy, Pandas, EDA, and supervised/unsupervised ML algorithms.",
      },
      {
        title: "Generative AI & LLM Engineering",
        body: "Developed LLM-powered applications with Transformers, LangChain, LangGraph, RAG architectures, prompt engineering, and vector databases.",
      },
    ],
  },
  {
    role: "AI Developer Intern",
    company: "Margam – Study Abroad",
    type: "Internship",
    period: "Jun 2025 – May 2026",
    quote:
      "Prototyped LLM-powered student assistants and automated study-abroad guidance workflows through evidence-based development.",
    bullets: [
      {
        title: "LLM-Powered Student Assistant",
        body: "Prototyped an LLM-powered student assistant using Python, LLM APIs, RAG pipelines, and prompt engineering to automate student guidance workflows.",
      },
      {
        title: "Stakeholder Collaboration & Evaluation",
        body: "Collaborated with product and design stakeholders to validate AI workflows, improve response quality through LLM experimentation, structured prompting, and user feedback.",
      },
      {
        title: "Rapid Prototyping & Production Transition",
        body: "Documented technical learnings and validated AI-driven solutions through rapid prototyping and workflow experimentation to support transition toward production.",
      },
    ],
  },
];

const EDUCATION = [
  {
    degree: "B.Tech in Computer Science & Engineering (AI & ML)",
    school: "Vaagdevi College of Engineering — Warangal",
    period: "2022 – 2026",
    score: "CGPA 8.15",
  },
  {
    degree: "Intermediate (MPC)",
    school: "Balaji Junior College — Warangal",
    period: "2020 – 2022",
    score: "CGPA 8.62",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-16 sm:py-28 px-4 sm:px-8 relative border-t border-[#f4f3ef]/8"
    >
      <div className="max-w-[1160px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Architectural Index Rail */}
          <div className="lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#34d399] mb-3">
                03 / Trajectory
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#f4f3ef] leading-[1.08]">
                Experience &amp; <br className="hidden lg:block" />
                Education.
              </h2>
              <p className="text-[14px] text-[#9a9891] mt-4 leading-relaxed">
                Professional trajectory spanning production AI engineering, large-scale technical education, and specialized AI/ML academics.
              </p>

              <div className="mt-8">
                <a
                  href="https://www.linkedin.com/in/himanshu-molkapuri/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-wider text-[#050506] bg-gradient-to-r from-[#34d399] to-[#38bdf8] hover:opacity-90 px-4 py-2.5 rounded-full font-semibold transition-opacity"
                >
                  <span>LinkedIn Profile</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Content Column */}
          <div className="lg:col-span-9 space-y-14">
            {/* Experience Timeline */}
            <div className="relative pl-6 sm:pl-8 border-l border-[#f4f3ef]/12 space-y-14">
              {EXPERIENCE.map((exp, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.1 }}
                  className="relative"
                >
                  <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-3.5 h-3.5 rounded-full bg-[#050506] border-2 border-[#34d399] shadow-[0_0_12px_rgba(52,211,153,0.45)]" />

                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-3">
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-[#f4f3ef] tracking-tight">
                        {exp.role}
                      </h3>
                      <p className="text-[14px] text-[#9a9891] mt-0.5">
                        <span className="text-[#34d399] font-medium">{exp.company}</span> · {exp.type}
                      </p>
                    </div>
                    <span className="font-mono-tech text-[11px] text-[#9a9891] uppercase tracking-wider tabular-nums">
                      {exp.period}
                    </span>
                  </div>

                  <blockquote className="my-4 p-4 bg-[#0b0b0e] border-l-2 border-[#818cf8] rounded-r-xl text-[14px] text-[#f4f3ef]/80 italic leading-relaxed">
                    &ldquo;{exp.quote}&rdquo;
                  </blockquote>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                    {exp.bullets.map((b, j) => (
                      <div
                        key={j}
                        className="p-4 rounded-xl bg-[#0b0b0e] border border-[#f4f3ef]/8"
                      >
                        <h4 className="text-[14px] font-semibold text-[#f4f3ef] mb-1.5">
                          {b.title}
                        </h4>
                        <p className="text-[13px] text-[#9a9891] leading-relaxed">
                          {b.body}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Education Grid */}
            <div className="pt-8 border-t border-[#f4f3ef]/8">
              <div className="flex items-center gap-2 mb-5">
                <GraduationCap className="w-4 h-4 text-[#818cf8]" />
                <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#818cf8]">
                  Academic Foundation
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.degree}
                    className="p-5 rounded-2xl bg-[#0b0b0e] border border-[#f4f3ef]/10 flex flex-col justify-between gap-3"
                  >
                    <div>
                      <span className="font-mono-tech text-[11px] text-[#9a9891]">
                        {edu.period}
                      </span>
                      <h4 className="font-display text-base font-bold text-[#f4f3ef] mt-1 leading-snug">
                        {edu.degree}
                      </h4>
                      <p className="text-[13px] text-[#9a9891] mt-1">{edu.school}</p>
                    </div>
                    <div className="pt-3 border-t border-[#f4f3ef]/6 flex items-center justify-between">
                      <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#38bdf8]">
                        {edu.score}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
