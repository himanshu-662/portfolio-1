import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";

export default function StickyHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 280);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollPct(Math.min(100, Math.round((y / docHeight) * 100)));
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Work", href: "#projects" },
    { label: "Stack", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "DMS AI", href: "#youtube" },
    { label: "Impact", href: "#achievements" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 w-[94%] max-w-[820px]">
      <div
        className={`relative overflow-hidden backdrop-blur-xl rounded-full px-4 sm:px-5 py-2.5 flex items-center justify-between transition-all duration-300 ${
          scrolled
            ? "bg-[#0b0b0e]/92 border border-[#f4f3ef]/15 shadow-[0_12px_40px_rgba(0,0,0,0.7)]"
            : "bg-[#050506]/55 border border-[#f4f3ef]/10 shadow-[0_6px_24px_rgba(0,0,0,0.35)]"
        }`}
      >
        {/* Multi-color scroll progress hairline */}
        <div
          className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-[#818cf8] via-[#38bdf8] to-[#34d399] transition-all duration-150"
          style={{ width: `${scrollPct}%` }}
        />

        {/* Brand Logo + DMS AI badge */}
        <a
          href="#"
          className="flex items-center text-[#f4f3ef] group no-underline shrink-0"
        >
          <BrandLogo size={30} showWordmark />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[13px] font-medium text-[#9a9891] hover:text-[#f4f3ef] px-2.5 py-1 rounded-full hover:bg-[#f4f3ef]/6 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href={`${import.meta.env.BASE_URL}Himanshu_Resume.pdf`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono-tech text-[11px] uppercase tracking-wider text-[#050506] bg-gradient-to-r from-[#818cf8] to-[#34d399] hover:opacity-90 px-3.5 py-1.5 rounded-full transition-opacity ml-2 font-semibold"
          >
            <span>Resume</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
        </nav>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <a
            href={`${import.meta.env.BASE_URL}Himanshu_Resume.pdf`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono-tech text-[11px] uppercase text-[#050506] bg-gradient-to-r from-[#818cf8] to-[#34d399] px-2.5 py-1 rounded-full font-semibold"
          >
            CV
          </a>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle Menu"
            className="p-1.5 rounded-full hover:bg-[#f4f3ef]/10 text-[#f4f3ef] transition-colors cursor-pointer"
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden mt-2 bg-[#0b0b0e]/95 backdrop-blur-2xl border border-[#f4f3ef]/12 rounded-2xl p-4 shadow-[0_16px_40px_rgba(0,0,0,0.75)] flex flex-col gap-1.5">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-sm font-medium text-[#9a9891] hover:text-[#f4f3ef] hover:bg-[#f4f3ef]/6 px-3 py-2 rounded-xl transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href={`${import.meta.env.BASE_URL}Himanshu_Resume.pdf`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="inline-flex items-center justify-between font-mono-tech text-xs uppercase text-[#050506] bg-gradient-to-r from-[#818cf8] to-[#34d399] px-3.5 py-2.5 rounded-xl mt-1 font-semibold"
          >
            <span>View Resume</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      )}
    </header>
  );
}
