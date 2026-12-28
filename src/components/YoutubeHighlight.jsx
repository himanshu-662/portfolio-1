import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Play, ArrowUpRight, Globe, Radio } from "lucide-react";

const CHANNEL_ID = "UCBJZPHSyqkOIhB7LEJFxq2w";
const RSS_ENDPOINT = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(
  `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`
)}`;
const BASE_URL = import.meta.env.BASE_URL;

const FALLBACK_VIDEOS = [
  {
    id: "MXrTlfnkAYs",
    title: "How to pass BEE",
    img: "https://img.youtube.com/vi/MXrTlfnkAYs/maxresdefault.jpg",
    link: "https://youtu.be/MXrTlfnkAYs",
    meta: "117K views",
    badge: "Top Video",
  },
  {
    id: "jqOsLqwQEJ4",
    title: "How to pass JAVA",
    img: "https://i9.ytimg.com/vi/jqOsLqwQEJ4/mqdefault.jpg?v=65cc8289&sqp=COCdttUG&rs=AOn4CLA3D9W6HKY3zhIjVWftFtjkGKWKVg",
    link: "https://youtu.be/jqOsLqwQEJ4",
    meta: "110K views",
  },
  {
    id: "y98tsEkPlq4",
    title: "How to pass EDC",
    img: "https://img.youtube.com/vi/y98tsEkPlq4/maxresdefault.jpg",
    link: "https://youtu.be/y98tsEkPlq4",
    meta: "100K views",
  },
];

function extractVideoId(item) {
  const link = item?.link || "";
  const match = link.match(/[?&]v=([^&]+)/);
  if (match?.[1]) return match[1];
  const guid = item?.guid || "";
  const parts = guid.split(":");
  return parts[parts.length - 1] || "";
}

function formatPublishedDate(dateStr) {
  if (!dateStr) return "Recent upload";
  const parsed = new Date(dateStr.replace(" ", "T") + "Z");
  if (Number.isNaN(parsed.getTime())) return "Recent upload";
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function YoutubeHighlight() {
  const [videos, setVideos] = useState(FALLBACK_VIDEOS);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    let active = true;
    const fetchLiveVideos = async () => {
      try {
        const res = await fetch(RSS_ENDPOINT);
        if (!res.ok) return;
        const data = await res.json();
        if (data?.status !== "ok" || !Array.isArray(data.items) || data.items.length === 0) {
          return;
        }
        const liveItems = data.items.slice(0, 3).map((item, idx) => {
          const vid = extractVideoId(item);
          return {
            id: vid || String(idx),
            title: item.title,
            img: vid
              ? `https://i.ytimg.com/vi/${vid}/hqdefault.jpg`
              : item.thumbnail,
            link: item.link,
            meta: formatPublishedDate(item.pubDate),
            badge: idx === 0 ? "Latest" : undefined,
          };
        });
        if (active && liveItems.length > 0) {
          setVideos(liveItems);
          setIsLive(true);
        }
      } catch {
        // Keep fallback videos on network/CORS failure
      }
    };
    fetchLiveVideos();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="youtube"
      className="py-16 sm:py-28 px-4 sm:px-8 relative border-t border-[#f4f3ef]/8"
    >
      <div className="max-w-[1160px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Architectural Index Rail */}
          <div className="lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#f43f5e] mb-3">
                04 / DMS AI Broadcast
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#f4f3ef] leading-[1.08]">
                Community <br className="hidden lg:block" />
                &amp; Media.
              </h2>
              <p className="text-[14px] text-[#9a9891] mt-4 leading-relaxed">
                Demystifying core engineering, machine learning, and AI automation for thousands of students.
              </p>
              <p className="font-mono-tech text-[11px] text-[#f43f5e] mt-4 uppercase tracking-wider">
                Content Creator &amp; Educator · Sep 2023 – Present
              </p>
              {isLive && (
                <div className="mt-4 inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-wider text-[#34d399] bg-[#34d399]/10 border border-[#34d399]/25 px-2.5 py-1 rounded-full">
                  <Radio className="w-3 h-3 animate-pulse" />
                  <span>Live YouTube Feed</span>
                </div>
              )}
            </div>
          </div>

          {/* Right Content Column */}
          <div className="lg:col-span-9 space-y-8">
            {/* DMS AI EduTech Official Website Card (Priority) */}
            <div className="bg-[#0b0b0e] border border-[#38bdf8]/30 hover:border-[#38bdf8]/60 rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12 transition-colors">
              <div className="md:col-span-5 bg-[#111116] border-b md:border-b-0 md:border-r border-[#f4f3ef]/8 relative overflow-hidden min-h-[190px]">
                <img
                  src={`${BASE_URL}dmsaiedu.png`}
                  alt="DMS AI EduTech Website"
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="md:col-span-7 p-5 sm:p-6 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-wider text-[#34d399] bg-[#34d399]/10 border border-[#34d399]/25 px-2.5 py-0.5 rounded-full">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#34d399]" />
                      Priority Platform
                    </span>
                    <span className="font-mono-tech text-[11px] text-[#9a9891]">
                      dmsaiedu.tech
                    </span>
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#f4f3ef] tracking-tight mb-2">
                    DMS AI EduTech Website
                  </h3>
                  <p className="text-[13.5px] text-[#9a9891] leading-relaxed">
                    Structured engineering roadmaps, exam preparation guides, AI tutorials, and student mentorship resources.
                  </p>
                </div>

                <div>
                  <a
                    href="https://www.dmsaiedu.tech"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-wider text-[#050506] bg-gradient-to-r from-[#818cf8] to-[#38bdf8] hover:opacity-90 px-4 py-2 rounded-full font-semibold transition-opacity"
                  >
                    <Globe className="w-3.5 h-3.5" />
                    <span>Visit dmsaiedu.tech</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Channel Banner */}
            <div className="p-5 sm:p-6 bg-[#0b0b0e] border border-[#f4f3ef]/12 rounded-2xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#dc2626] flex items-center justify-center text-white shrink-0 shadow-[0_0_24px_rgba(220,38,38,0.3)]">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
                  </svg>
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-lg font-bold text-[#f4f3ef] tracking-tight">
                      dms ai edu tech
                    </h3>
                    <span className="font-mono-tech text-[10px] text-[#9a9891] border border-[#f4f3ef]/12 px-2 py-0.5 rounded-full">
                      Self-directed · Sep 2023 – Present
                    </span>
                  </div>
                  <p className="font-mono-tech text-[11px] text-[#9a9891] mt-0.5">
                    20,000+ Subscribers · 6M+ Views · 2,000+ Students Mentored
                  </p>
                </div>
              </div>

              <a
                href={`https://www.youtube.com/channel/${CHANNEL_ID}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-wider text-[#f4f3ef] bg-[#dc2626] hover:bg-[#ef4444] px-5 py-2.5 rounded-full transition-colors shrink-0 font-medium"
              >
                <span>Subscribe</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Creator & Educator Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-[#0b0b0e] border border-[#f4f3ef]/10">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#f43f5e] mb-1.5">
                  Engineering Mentorship
                </p>
                <p className="text-[13.5px] text-[#9a9891] leading-relaxed">
                  Mentored 2,000+ engineering students through academic guidance, technical education, and career-focused support.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-[#0b0b0e] border border-[#f4f3ef]/10">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#f43f5e] mb-1.5">
                  Community &amp; Video Reach
                </p>
                <p className="text-[13.5px] text-[#9a9891] leading-relaxed">
                  Built and grew an engaged community across YouTube, generating 6M+ views delivering insights in AI, automation, and core engineering.
                </p>
              </div>
            </div>

            {/* Live Video Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {videos.map((v, i) => (
                <motion.a
                  key={v.id}
                  href={v.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="group bg-[#0b0b0e] border border-[#f4f3ef]/10 hover:border-[#f43f5e]/45 rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 no-underline"
                >
                  <div className="aspect-video w-full bg-[#111116] relative overflow-hidden">
                    <img
                      src={v.img}
                      alt={v.title}
                      loading="lazy"
                      className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-black/35 flex items-center justify-center">
                      <div className="w-10 h-10 rounded-full bg-[#050506]/80 border border-[#f4f3ef]/20 flex items-center justify-center group-hover:bg-[#f43f5e] group-hover:text-white transition-colors">
                        <Play className="w-4 h-4 ml-0.5" fill="currentColor" />
                      </div>
                    </div>
                    {v.badge && (
                      <span className="absolute top-3 left-3 font-mono-tech text-[9px] uppercase tracking-wider bg-[#dc2626] text-white px-2.5 py-0.5 rounded-full">
                        {v.badge}
                      </span>
                    )}
                  </div>

                  <div className="p-4 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <h4 className="font-display text-[15px] font-bold text-[#f4f3ef] group-hover:text-[#f43f5e] truncate transition-colors">
                        {v.title}
                      </h4>
                      <p className="font-mono-tech text-[11px] text-[#9a9891] mt-0.5">
                        {v.meta}
                      </p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#9a9891] group-hover:text-[#f4f3ef] shrink-0 transition-colors" />
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
