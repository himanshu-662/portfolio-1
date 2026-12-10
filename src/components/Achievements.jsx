import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const STATS = [
  { value: "20K+", label: "YouTube Subscribers", gradient: "from-[#f43f5e] to-[#fb7185]" },
  { value: "6M+", label: "Global Views", gradient: "from-[#38bdf8] to-[#818cf8]" },
  { value: "2K+", label: "Students Mentored", gradient: "from-[#f59e0b] to-[#fbbf24]" },
  { value: "10+", label: "Live Deployments", gradient: "from-[#34d399] to-[#2dd4bf]" },
];

const MILESTONES = [
  {
    num: "01",
    tag: "MARGAM AI · COMPETITION",
    title: "2nd Prize Winner – Student Community Presentation Challenge",
    desc: "Represented Margam AI and pitched its vision as an AI Pre-Counsellor for study-abroad aspirants, validating generative AI workflows with active student communities.",
    link: "https://ai.yourmargam.com",
    linkText: "View Margam AI",
  },
  {
    num: "02",
    tag: "DMS AI EDUTECH · ACADEMIC IMPACT",
    title: "Mentored 2,000+ Engineering Students",
    desc: "Provided hands-on academic guidance, technical education, and career-focused support in AI, software development, and core engineering concepts.",
    link: "https://www.youtube.com/@dmsaiedutech",
    linkText: "Explore Community",
  },
];

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="py-16 sm:py-28 px-4 sm:px-8 relative border-t border-[#f4f3ef]/8"
    >
      <div className="max-w-[1160px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Architectural Index Rail */}
          <div className="lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#f59e0b] mb-3">
                05 / Recognition
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#f4f3ef] leading-[1.08]">
                Milestones.
              </h2>
              <p className="text-[14px] text-[#9a9891] mt-4 leading-relaxed">
                Reach across engineering communities, student mentorship, and AI product competitions.
              </p>
            </div>
          </div>

          {/* Right Content Column */}
          <div className="lg:col-span-9 space-y-10">
            {/* 4-Column Metric Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {STATS.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="p-5 bg-[#0b0b0e] border border-[#f4f3ef]/10 rounded-2xl flex flex-col justify-between min-h-[112px]"
                >
                  <h3 className={`font-display text-3xl sm:text-4xl font-extrabold bg-gradient-to-br ${stat.gradient} bg-clip-text text-transparent tracking-tight`}>
                    {stat.value}
                  </h3>
                  <p className="font-mono-tech text-[10px] text-[#9a9891] uppercase tracking-wider mt-2">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Numbered Editorial Milestones */}
            <div className="divide-y divide-[#f4f3ef]/10 border-y border-[#f4f3ef]/10">
              {MILESTONES.map((item) => (
                <motion.div
                  key={item.num}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4 }}
                  className="py-7 flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-8"
                >
                  <span className="font-mono-tech text-[13px] text-[#f59e0b] shrink-0 sm:pt-1">
                    {item.num}
                  </span>

                  <div className="flex-1">
                    <p className="font-mono-tech text-[10px] text-[#9a9891] uppercase tracking-[0.16em] mb-1.5">
                      {item.tag}
                    </p>
                    <h4 className="font-display text-lg sm:text-xl font-bold text-[#f4f3ef] tracking-tight leading-snug mb-2">
                      {item.title}
                    </h4>
                    <p className="text-[14px] text-[#9a9891] leading-relaxed mb-4">
                      {item.desc}
                    </p>
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-wider text-[#f4f3ef] hover:text-[#f59e0b] transition-colors"
                    >
                      <span>{item.linkText}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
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
