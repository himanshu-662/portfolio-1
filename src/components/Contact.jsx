import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, ArrowUpRight, Copy, Check } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";

const CONTACTS = [
  { icon: MapPin, label: "Warangal, India", href: null },
  { icon: Phone, label: "+91-8121232754", href: "tel:+918121232754" },
  { icon: Mail, label: "molkapurihimanshu@gmail.com", href: "mailto:molkapurihimanshu@gmail.com" },
];

const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/himanshu-molkapuri/" },
  { label: "GitHub", href: "https://github.com/himanshu-662" },
  { label: "YouTube", href: "https://www.youtube.com/@dmsaiedutech" },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const email = "molkapurihimanshu@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (
        e.key.toLowerCase() === "c" &&
        !["input", "textarea"].includes(document.activeElement?.tagName.toLowerCase())
      ) {
        handleCopyEmail();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <section
      id="contact"
      className="py-16 sm:py-28 px-4 sm:px-8 relative bg-[#050506] border-t border-[#f4f3ef]/8"
    >
      <div className="max-w-[1160px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Architectural Index Rail */}
          <div className="lg:col-span-3">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#34d399] mb-3">
              06 / Contact
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#f4f3ef] leading-[1.08]">
              Start a <br className="hidden lg:block" />
              Conversation.
            </h2>
          </div>

          {/* Right Content Column */}
          <div className="lg:col-span-9">
            <h3 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#f4f3ef] leading-[1.08] max-w-2xl">
              Let&apos;s work <span className="gradient-text">together.</span>
            </h3>
            <p className="text-[15px] sm:text-base text-[#9a9891] mt-4 max-w-xl leading-relaxed">
              Open to AI/ML Engineering, Agentic Systems, and Full-Stack Product roles. Reach out directly or press <kbd className="font-mono-tech text-[11px] px-1.5 py-0.5 bg-[#111116] border border-[#f4f3ef]/15 rounded text-[#34d399]">C</kbd> to copy my email.
            </p>

            {/* Interactive Email Copy Pill */}
            <div className="my-8 relative inline-block max-w-full">
              <button
                onClick={handleCopyEmail}
                className="group inline-flex items-center gap-2.5 sm:gap-3 font-mono-tech text-[11px] sm:text-[12px] text-[#f4f3ef] bg-[#0b0b0e] border border-[#f4f3ef]/15 hover:border-[#34d399]/60 px-4 sm:px-5 py-3 rounded-full transition-all cursor-pointer max-w-full"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-[#34d399] shrink-0" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-[#38bdf8] shrink-0" />
                )}
                <span className="truncate">
                  <span className="hidden sm:inline">
                    Press{" "}
                    <kbd className="px-1.5 py-0.5 text-[11px] bg-[#111116] border border-[#f4f3ef]/15 rounded text-[#34d399] font-semibold">
                      C
                    </kbd>{" "}
                    to copy{" "}
                  </span>
                  <span className="sm:hidden">Tap to copy </span>
                  {email}
                </span>
              </button>

              <AnimatePresence>
                {copied && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-1/2 -translate-x-1/2 -top-10 bg-[#f4f3ef] text-[#050506] font-mono-tech text-[11px] font-semibold px-3 py-1.5 rounded-lg shadow-xl pointer-events-none whitespace-nowrap z-30"
                  >
                    Copied to clipboard!
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Direct Contact Pills */}
            <div className="flex flex-wrap gap-2.5 mb-10">
              {CONTACTS.map(({ icon: Icon, label, href }) => {
                const content = (
                  <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] sm:text-[12px] text-[#f4f3ef]/85 bg-[#0b0b0e] border border-[#f4f3ef]/10 px-3.5 sm:px-4 py-2.5 rounded-xl hover:border-[#38bdf8]/45 transition-colors max-w-full">
                    <Icon className="w-3.5 h-3.5 text-[#38bdf8] shrink-0" />
                    <span className="break-all sm:break-normal">{label}</span>
                  </span>
                );
                return href ? (
                  <a key={label} href={href} className="no-underline">
                    {content}
                  </a>
                ) : (
                  <span key={label}>{content}</span>
                );
              })}
            </div>

            {/* Primary CTA Buttons */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 mb-14 sm:mb-16">
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#818cf8] via-[#38bdf8] to-[#34d399] text-[#050506] hover:opacity-90 font-semibold font-mono-tech text-[12px] uppercase tracking-wider px-6 py-3.5 sm:py-3 rounded-full transition-opacity"
              >
                <span>Send Email</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={`${import.meta.env.BASE_URL}Himanshu_Resume.pdf`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#0b0b0e] text-[#f4f3ef] border border-[#f4f3ef]/15 hover:border-[#818cf8]/50 font-mono-tech text-[12px] uppercase tracking-wider px-6 py-3.5 sm:py-3 rounded-full transition-colors"
              >
                <span>View Resume</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Footer Bar */}
            <footer className="pt-8 border-t border-[#f4f3ef]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <BrandLogo size={26} />
                <p className="font-mono-tech text-[11px] text-[#63615b]">
                  © {new Date().getFullYear()} Himanshu Molkapuri · DMS AI · Built with React, Vite &amp; Tailwind CSS
                </p>
              </div>
              <div className="flex items-center gap-5">
                {SOCIALS.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono-tech text-[11px] uppercase tracking-wider text-[#9a9891] hover:text-[#38bdf8] transition-colors"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </footer>
          </div>
        </div>
      </div>
    </section>
  );
}
