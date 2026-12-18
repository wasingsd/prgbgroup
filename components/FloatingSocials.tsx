"use client";

import { usePathname } from "next/navigation";

type SocialConfig = {
  line: string;
  tiktok: string;
  facebook: string;
  instagram: string;
};

const SOCIAL_MAP: Record<string, SocialConfig> = {
  "/pr-cargo": {
    line: "https://lin.ee/wmFaoS6",
    tiktok: "https://www.tiktok.com/@pr.cargogroup?_r=1&_t=ZS-9Cl7tiQR0Ig",
    facebook: "https://www.facebook.com/profile.php?id=61571014403006",
    instagram: "https://www.instagram.com/pr.cargogroup?bqrl=ZmFwanNqeHhsdnB4",
  },
  "/pr-travel": {
    line: "https://lin.ee/VrrFxsn",
    tiktok: "https://www.tiktok.com/@pr.travelgroup?_r=1&_t=ZS-9Cl7vQlUq7I",
    facebook: "https://www.facebook.com/profile.php?id=61580717166049",
    instagram: "https://www.instagram.com/pr.travelgroup?lqvp=MW5vZXFwdzB2b2czZQ==",
  },
  "/pr-education": {
    line: "https://lin.ee/QdcCKVC",
    tiktok: "https://www.tiktok.com/@pr.global.educatio?_r=1&_t=ZS-9Cl7yb8SmBg",
    facebook: "https://www.facebook.com/profile.php?id=61596783218872",
    instagram:
      "https://www.instagram.com/pr.educationgroup?utm_source=ig_web_button_share_sheet&lqvp=ZDNlZDc0MzIxNw==",
  },
};

export default function FloatingSocials() {
  const pathname = usePathname().replace(/\/$/, "") || "/";
  const config = SOCIAL_MAP[pathname];

  if (!config) return null;

  const items = [
    {
      name: "LINE",
      href: config.line,
      bg: "#06C755",
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white" aria-hidden="true">
          <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" />
        </svg>
      ),
    },
    {
      name: "TikTok",
      href: config.tiktok,
      bg: "#111827",
      svg: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white" aria-hidden="true">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.87a8.16 8.16 0 0 0 4.76 1.52v-3.4a4.85 4.85 0 0 1-1-.3z" />
        </svg>
      ),
    },
    {
      name: "Facebook",
      href: config.facebook,
      bg: "#1877F2",
      svg: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white" aria-hidden="true">
          <path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.325V1.325C24 .593 23.407 0 22.675 0z" />
        </svg>
      ),
    },
    {
      name: "Instagram",
      href: config.instagram,
      bg: "linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)",
      svg: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white" aria-hidden="true">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
        </svg>
      ),
    },
  ];

  return (
    <aside
      aria-label="ช่องทางโซเชียลมีเดีย"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 md:bottom-auto md:left-auto md:right-5 md:top-1/2 md:translate-x-0 md:-translate-y-1/2 z-40 flex flex-row md:flex-col gap-2.5 px-2.5 py-1.5 md:p-1.5 rounded-full bg-white/90 backdrop-blur-md border border-gray-200/80 shadow-[0_8px_28px_rgba(15,23,42,0.14)]"
    >
      {items.map((item) => (
        <a
          key={item.name}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          title={item.name}
          aria-label={item.name}
          style={{ background: item.bg }}
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center shadow-sm hover:scale-110 transition-transform duration-200"
        >
          {item.svg}
        </a>
      ))}
    </aside>
  );
}
