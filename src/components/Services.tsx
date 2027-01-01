import { FaClapperboard, FaPalette, FaCode, FaInstagram, FaCalendar, FaCamera } from "react-icons/fa6";

const SERVICES = [
  {
    icon: FaClapperboard,
    title: "Production",
    desc: "Directing, producing, camera operation, lighting & sound, and live news anchoring across broadcast and documentary formats.",
    tags: ["Directing", "Producing", "Camera", "Lighting & Sound", "News Anchoring"],
    href: "https://youtube.com/@techxplore-pete", // external
  },
  {
    icon: FaPalette,
    title: "Post-Production",
    desc: "Editing, color grading and audio finishing that takes raw footage to compelling stories.",
    tags: ["Premiere Pro", "DaVinci Resolve", "Color Grading", "iZotope RX", "Motion Graphics"],
    href: "#work", // internal: scrolls to the section with id="work"
  },
  {
    icon: FaCamera,
    title: "Photography",
    desc: "Capturing striking visual stories, behind-the-scenes moments, and stills with an eye for composition.",
    tags: ["Still Photography", "Composition", "Lighting", "Visual Storytelling", "Editing"],
    href: "#gallery", // internal
  },
  {
    icon: FaInstagram,
    title: "Social Media Management",
    desc: "Curating and editing digital content to build engagement, optimize reach, and manage online presence.",
    tags: ["Content Strategy", "Video Editing", "Audience Engagement", "Platform Growth"],
    href: "https://www.instagram.com/petershako_", // swap for the page you managed
  },
  {
    icon: FaCode,
    title: "Development",
    desc: "Software built on a Linux-first workflow, from scripting utilities to full web apps.",
    tags: ["Python", "JavaScript", "HTML / CSS / Django", "Linux / Arch", "Cybersecurity"],
    href: "https://github.com/PeterShako",
  },
  {
    icon: FaCalendar,
    title: "Technical Lead & Festival Organization",
    desc: "Coordinating technical pipelines, managing live streams, and organizing film festival showcases.",
    tags: ["Event Coordination", "Live Streaming", "Technical Direction", "Festival Management"],
    href: "https://uonbi.ac.ke/news/living-through-change-3rd-edition-vuka-film-festival-and-launch-africa-media-innovation-lab",// no href: icon stays non-clickable
  },
];

const isExternal = (href: string) => /^https?:\/\//.test(href);

export default function Services() {
  return (
    <section id="services" className="bg-[var(--ink)] py-24 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[var(--coral)] mb-3">
            What I Do
          </p>
          <h2 className="font-display text-3xl sm:text-4xl">My Services</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((s) => {
            const iconBox =
              "w-14 h-14 rounded-xl flex items-center justify-center border border-[var(--coral)]/40 text-[var(--coral)] text-2xl mb-6 group-hover:bg-[var(--coral)] group-hover:text-[#0b0c10] transition-colors";

            return (
              <div
                key={s.title}
                className="group border border-white/10 rounded-2xl p-8 bg-[var(--panel)] hover:border-[var(--coral)]/60 hover:-translate-y-1 transition-all duration-300"
              >
                {s.href ? (
                  <a
                    href={s.href}
                    aria-label={`Open ${s.title}`}
                    {...(isExternal(s.href)
                      ? { target: "_blank", rel: "noreferrer" }
                      : {})}
                    className={`${iconBox} hover:scale-105`}
                  >
                    <s.icon />
                  </a>
                ) : (
                  <div className={iconBox}>
                    <s.icon />
                  </div>
                )}

                <h3 className="font-display text-xl mb-3">{s.title}</h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed mb-5">
                  {s.desc}
                </p>
                <div className="flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] px-2.5 py-1 rounded-full border border-white/10 text-[var(--muted)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}