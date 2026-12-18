import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import TikTokPost from "@/components/TikTokPost";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  GraduationCap,
  MessageCircle,
  Phone,
  Plane,
  ShieldCheck,
  Truck,
  type LucideIcon,
} from "lucide-react";
import Mascot from "@/app/assets/images/mascot-telescope-box.png";
import LogoCargo from "@/app/assets/images/logo-cargo-new.png";
import LogoTravel from "@/app/assets/images/logo-travel-new.png";
import LogoEducation from "@/app/assets/images/logo-education.png";
import { LINE_URL, PHONE, TIKTOK_URL } from "@/app/utils/site";

type BusinessUnit = {
  id: string;
  name: string;
  badge: string;
  summary: string;
  highlights: string[];
  href: string;
  cta: string;
  logo?: StaticImageData;
  mascot?: StaticImageData;
  icon: LucideIcon;
  accentColor: string;
  softBg: string;
  borderColor: string;
};

const businessUnits: BusinessUnit[] = [
  {
    id: "pr-cargo",
    name: "PR Cargo",
    badge: "ขนส่ง & นำเข้า",
    summary:
      "นำเข้าสินค้าจีน–ไทย (ทางรถ/ทางเรือ) และเกาหลี–ไทย (ทางแอร์/ทางเรือ) พร้อมเคลียร์ภาษีครบวงจร",
    highlights: ["จีน–ไทย ทางรถ 3–5 วัน / เรือ 12–15 วัน", "เกาหลี–ไทย ฟรีค่ากดสั่งซื้อ"],
    href: "/pr-cargo",
    cta: "เข้าสู่บริการ PR Cargo",
    logo: LogoCargo,
    icon: Truck,
    accentColor: "#d81926",
    softBg: "#fff2f2",
    borderColor: "border-red-100",
  },
  {
    id: "pr-travel",
    name: "PR Travel",
    badge: "ท่องเที่ยว & ดูงาน",
    summary:
      "แพ็คเกจทัวร์คุณภาพ ทัวร์ดูงานแฟร์ จีน–ไทย ล่ามเจรจาธุรกิจ และออกแบบทริปส่วนตัว",
    highlights: ["ทัวร์กลุ่ม & Private Group", "ทริปดูงาน & ศึกษาดูงาน"],
    href: "/pr-travel",
    cta: "เข้าสู่บริการ PR Travel",
    logo: LogoTravel,
    icon: Plane,
    accentColor: "#087f80",
    softBg: "#ddf3ef",
    borderColor: "border-teal-100",
  },
  {
    id: "pr-education",
    name: "PR Education",
    badge: "เรียนต่อจีน",
    summary:
      "แนะแนวเรียนต่อประเทศจีนทุกระดับชั้น คอร์สภาษาจีน ยื่นทุนรัฐบาลจีน (CSC) และ Summer Camp",
    highlights: ["ดูแลสมัครเรียน ทุน และวีซ่าครบวงจร", "ทีมประสานงานดูแลในไทยและจีน"],
    href: "/pr-education",
    cta: "เข้าสู่บริการ PR Education",
    logo: LogoEducation,
    icon: GraduationCap,
    accentColor: "#6a1b9a",
    softBg: "#f5e6fa",
    borderColor: "border-purple-100",
  },
];

const videos = [
  { id: "7545742823274892551", type: "video" },
  { id: "7448006782632381714", type: "photo" },
  { id: "7582104724971801874", type: "video" },
] as const;

export default function Home() {
  return (
    <div className="bg-gradient-to-b from-white via-[#fafafa] to-white">
      {/* 1. MODERN CORPORATE HERO */}
      <section className="relative overflow-hidden border-b border-gray-100 bg-gradient-to-br from-[#fff5f5] via-white to-[#f8fafc] py-12 lg:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-red-500/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-0 w-96 h-96 rounded-full bg-amber-400/10 blur-3xl"
        />

        <div className="site-container relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-red-100 text-[#d81926] text-xs font-extrabold tracking-wide shadow-xs">
              <Building2 size={15} />
              <span>PR GLOBAL GROUP (PRGB)</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold leading-[1.16] text-gray-900">
              เชื่อมต่อโลกธุรกิจ
              <br />
              <span className="text-[#d81926]">การเดินทาง และการศึกษา</span>
              <br />
              ครบ จบ ในเครือเดียว
            </h1>

            <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-2xl">
              กลุ่มบริษัท <strong>PR Global Group</strong>{" "}
              ผู้เชี่ยวชาญด้านบริการนำเข้าสินค้าจีน–เกาหลี ทัวร์ดูงานและท่องเที่ยว
              แนะแนวศึกษาต่อประเทศจีน และธุรกิจในเครือครบวงจร
              พร้อมทีมงานมืออาชีพดูแลเคียงข้างคุณทุกก้าว
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#prgb-businesses"
                className="button button-primary shadow-md"
              >
                สำรวจธุรกิจในเครือ
                <ArrowRight size={18} />
              </a>
              <a
                href={LINE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="button button-outline bg-white"
              >
                ปรึกษาทีมงานผ่าน LINE
                <MessageCircle size={18} />
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs sm:text-sm font-semibold text-gray-600">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#d81926]" />
                ขนส่งนำเข้า จีน–เกาหลี–ไทย
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#087f80]" />
                ทัวร์และดูงานต่างประเทศ
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#6a1b9a]" />
                แนะแนวศึกษาต่อจีนครบวงจร
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-3xl bg-gradient-to-br from-white via-red-50/40 to-amber-50/40 border border-red-100/70 shadow-[0_20px_50px_rgba(15,23,42,0.07)] flex items-center justify-center p-6">
              <Image
                src={Mascot}
                alt="มาสคอต PR Global Group"
                fill
                priority
                sizes="(max-width: 1024px) 288px, 384px"
                className="object-contain p-4"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. BUSINESS UNITS OVERVIEW */}
      <section id="prgb-businesses" className="section-pad">
        <div className="site-container space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-100 text-[#d81926] text-xs font-extrabold uppercase tracking-wider">
                Our Business Group
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-gray-900">
                PR Global Group <span className="text-[#d81926]">ทำอะไรบ้าง</span>
              </h2>
              <p className="text-sm sm:text-base text-gray-600 max-w-2xl">
                ภาพรวม 3 กลุ่มธุรกิจในเครือ
                ที่ออกแบบมาเพื่อเชื่อมต่อโอกาสทางธุรกิจ การเดินทาง และการศึกษาของคุณ
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#d81926] hover:underline self-start lg:self-auto"
            >
              ติดต่อสอบถามข้อมูลทุกกลุ่มธุรกิจ
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {businessUnits.map((unit) => {
              const Icon = unit.icon;
              return (
                <article
                  key={unit.id}
                  className={`group rounded-3xl bg-white border ${unit.borderColor} p-6 sm:p-7 shadow-[0_8px_30px_rgba(15,23,42,0.05)] hover:shadow-[0_18px_45px_rgba(15,23,42,0.1)] transition-all duration-300 flex flex-col justify-between gap-6`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div
                          className="relative w-16 h-16 rounded-2xl border flex-shrink-0 overflow-hidden"
                          style={{
                            backgroundColor: unit.softBg,
                            borderColor: "rgba(15, 23, 42, 0.06)",
                          }}
                        >
                          {unit.logo && (
                            <Image
                              src={unit.logo}
                              alt={unit.name}
                              fill
                              sizes="64px"
                              className="object-contain p-1.5"
                            />
                          )}
                        </div>
                        <div className="min-w-0 space-y-1">
                          <span
                            className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold whitespace-nowrap"
                            style={{
                              backgroundColor: unit.softBg,
                              color: unit.accentColor,
                            }}
                          >
                            <Icon size={12} />
                            {unit.badge}
                          </span>
                          <h3 className="text-xl font-extrabold text-gray-900 leading-tight">
                            {unit.name}
                          </h3>
                        </div>
                      </div>
                    </div>

                    <p className="text-sm text-gray-600 leading-relaxed">
                      {unit.summary}
                    </p>

                    <ul className="space-y-2 pt-3 border-t border-gray-100 text-xs sm:text-sm font-semibold text-gray-700">
                      {unit.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0"
                            style={{ backgroundColor: unit.accentColor }}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={unit.href}
                    className="w-full py-3 px-4 rounded-full text-xs sm:text-sm font-bold text-white flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
                    style={{ backgroundColor: unit.accentColor }}
                  >
                    {unit.cta}
                    <ArrowRight size={16} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. TIKTOK UPDATES */}
      <section
        id="updates"
        className="section-pad bg-gradient-to-b from-[#f8fafc] via-[#fff5f5]/40 to-[#f8fafc] border-y border-gray-100"
      >
        <div className="site-container space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-100 text-[#d81926] text-xs font-extrabold uppercase tracking-wider">
                TikTok Updates
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
                อัปเดตบรรยากาศจริง{" "}
                <span className="text-[#d81926]">ผ่าน TikTok ของเรา</span>
              </h2>
              <p className="text-sm sm:text-base text-gray-600">
                ชมผลงาน การขนส่งจริง ทริปเดินทาง และกิจกรรมจากลูกค้า PR Global Group
              </p>
            </div>
            <a
              href={TIKTOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-red-200 text-[#d81926] text-xs sm:text-sm font-bold shadow-xs hover:bg-red-50 transition self-start sm:self-auto"
            >
              ดูวิดีโอทั้งหมด
              <ArrowUpRight size={17} />
            </a>
          </div>
          <div className="social-grid">
            {videos.map(({ id, type }) => (
              <TikTokPost key={id} id={id} type={type} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. CONTACT CTA BANNER */}
      <section className="contact-banner">
        <div className="site-container contact-banner-inner">
          <div>
            <h2>พร้อมยกระดับธุรกิจและการเดินทางของคุณหรือยัง?</h2>
            <p>
              ปรึกษาเราได้ทุกกลุ่มธุรกิจ ทั้งนำเข้าสินค้า ท่องเที่ยว และศึกษาต่อจีน
            </p>
          </div>
          <div className="banner-actions">
            <Link href="/contact" className="button button-white">
              ติดต่อทีมงาน
              <ArrowRight size={18} />
            </Link>
            <a href={`tel:${PHONE}`} className="banner-phone">
              <Phone size={18} />
              {PHONE}
            </a>
          </div>
          <MessageCircle
            className="banner-decoration"
            size={155}
            aria-hidden="true"
          />
        </div>
      </section>
    </div>
  );
}
