const SOCIALS = [
  { label: "GitHub", href: "https://github.com/PeterShako" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/peter-shako-07335a315/" },
  { label: "YouTube", href: "https://youtube.com/@techxplore-pete" },
  { label: "Instagram", href: "https://www.instagram.com/petershako_" },
  { label: "TikTok", href: "https://www.tiktok.com/@peter_shako" },
];

export default function Footer() {
  return (
    <footer className="bg-[var(--ink)] border-t border-white/10 py-8 px-5 text-center">
      <p className="text-xs text-[var(--muted)]">
        © 2026 Peter Shako · Nairobi, Kenya
      </p>
      <p className="mt-3 text-xs text-[var(--muted)] flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
        {SOCIALS.map((s, i) => (
          <span key={s.label} className="flex items-center gap-2">
            <a
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[var(--coral)] transition-colors"
            >
              {s.label}
            </a>
            {i < SOCIALS.length - 1 && <span aria-hidden="true">·</span>}
          </span>
        ))}
      </p>
    </footer>
  );
}