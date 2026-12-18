import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Clock,
  GraduationCap,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Plane,
  Truck,
} from "lucide-react";
import Mascot from "@/app/assets/images/mascot-laptop.png";
import { EMAIL, PHONE, TIKTOK_URL } from "@/app/utils/site";

const businessContacts = [
  {
    id: "cargo",
    name: "PR Cargo",
    subtitle: "นำเข้าสินค้าจีน–ไทย และ เกาหลี–ไทย",
    accent: "#d81926",
    softBg: "#fff2f2",
    border: "border-red-100",
    icon: Truck,
    pageHref: "/pr-cargo",
    lineUrl: "https://lin.ee/wmFaoS6",
    tiktokUrl:
      "https://www.tiktok.com/@pr.cargogroup?_r=1&_t=ZS-9Cl7tiQR0Ig",
    facebookUrl: "https://www.facebook.com/profile.php?id=61571014403006",
    instagramUrl:
      "https://www.instagram.com/pr.cargogroup?bqrl=ZmFwanNqeHhsdnB4",
  },
  {
    id: "travel",
    name: "PR Travel",
    subtitle: "ทัวร์สายมู · ทัวร์ธุรกิจ · จอยกรุ๊ป · Private Tour · จองรถ",
    accent: "#087f80",
    softBg: "#ddf3ef",
    border: "border-teal-100",
    icon: Plane,
    pageHref: "/pr-travel",
    lineUrl: "https://lin.ee/VrrFxsn",
    tiktokUrl:
      "https://www.tiktok.com/@pr.travelgroup?_r=1&_t=ZS-9Cl7vQlUq7I",
    facebookUrl: "https://www.facebook.com/profile.php?id=61580717166049",
    instagramUrl:
      "https://www.instagram.com/pr.travelgroup?lqvp=MW5vZXFwdzB2b2czZQ==",
  },
  {
    id: "education",
    name: "PR Education",
    subtitle: "แนะแนวเรียนต่อจีน · ยื่นทุนการศึกษา & Summer Camp",
    accent: "#6a1b9a",
    softBg: "#f5e6fa",
    border: "border-purple-100",
    icon: GraduationCap,
    pageHref: "/pr-education",
    lineUrl: "https://lin.ee/QdcCKVC",
    tiktokUrl:
      "https://www.tiktok.com/@pr.global.educatio?_r=1&_t=ZS-9Cl7yb8SmBg",
    facebookUrl: "https://www.facebook.com/profile.php?id=61596783218872",
    instagramUrl:
      "https://www.instagram.com/pr.educationgroup?utm_source=ig_web_button_share_sheet&lqvp=ZDNlZDc0MzIxNw==",
  },
];

export default function ContactPage() {
  return (
    <div className="bg-gradient-to-b from-white via-[#f8fafc] to-white pb-16">
      {/* 1. MODERN HERO */}
      <section className="relative overflow-hidden border-b border-slate-200/70 bg-gradient-to-br from-[#e6f0f3] via-white to-[#f8fafc] py-12 lg:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#073b4c]/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-0 w-96 h-96 rounded-full bg-[#087f80]/10 blur-3xl"
        />

        <div className="site-container relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-200 text-[#073b4c] text-xs font-extrabold tracking-wide shadow-xs">
              <Building2 size={15} />
              <span>CONTACT PR GLOBAL GROUP</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight text-[#073b4c]">
              ทุกคำถาม
              <br />
              <span className="text-[#087f80]">เราพร้อมดูแลคุณ</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              ติดต่อทีมงาน <strong>PR Global Group (PRGB)</strong>{" "}
              เพื่อปรึกษาบริการนำเข้าสินค้าจีน–เกาหลี (PR Cargo),
              แพ็คเกจทัวร์และจองรถ (PR Travel)
              หรือแนะแนวศึกษาต่อประเทศจีนครบวงจร (PR Education)
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={`tel:${PHONE}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#073b4c] text-white font-bold text-sm shadow-md hover:bg-[#042834] transition"
              >
                <Phone size={17} />
                โทรสายด่วน {PHONE}
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-slate-200 text-[#073b4c] font-bold text-sm shadow-xs hover:bg-slate-50 transition"
              >
                <Mail size={17} />
                {EMAIL}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-3xl bg-white/90 backdrop-blur-md border border-slate-200/80 shadow-[0_20px_50px_rgba(7,59,76,0.08)] p-6 flex flex-col items-center justify-center">
              <div className="relative w-52 h-52 sm:w-60 sm:h-60">
                <Image
                  src={Mascot}
                  alt="มาสคอต PR Global Group พร้อมตอบคำถามของคุณ"
                  fill
                  priority
                  sizes="(max-width: 760px) 208px, 240px"
                  className="object-contain"
                />
              </div>
              <span className="mt-2 px-4 py-1.5 rounded-full bg-[#e6f0f3] text-[#073b4c] text-xs font-extrabold">
                ปรึกษาฟรี ทีมงานพร้อมดูแลทุกขั้นตอน
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="site-container space-y-12 pt-10">
        {/* 2. DEDICATED BUSINESS CHANNELS */}
        <section className="space-y-6">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#e6f0f3] text-[#073b4c] text-xs font-extrabold uppercase tracking-wider">
              Official Channels
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#073b4c]">
              เลือกติดต่อตามกลุ่มธุรกิจ
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              เชื่อมต่อ LINE Official และโซเชียลมีเดียของแต่ละแผนกได้โดยตรง
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {businessContacts.map((biz) => {
              const Icon = biz.icon;
              return (
                <article
                  key={biz.id}
                  className={`rounded-3xl bg-white border ${biz.border} p-6 shadow-[0_8px_30px_rgba(15,23,42,0.05)] hover:shadow-[0_16px_42px_rgba(15,23,42,0.09)] transition flex flex-col justify-between gap-5`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center"
                        style={{
                          backgroundColor: biz.softBg,
                          color: biz.accent,
                        }}
                      >
                        <Icon size={24} />
                      </div>
                      <Link
                        href={biz.pageHref}
                        className="inline-flex items-center gap-1 text-xs font-bold hover:underline"
                        style={{ color: biz.accent }}
                      >
                        ดูหน้าบริการ
                        <ArrowRight size={14} />
                      </Link>
                    </div>

                    <div>
                      <h3 className="text-xl font-extrabold text-gray-900">
                        {biz.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-600 mt-1 leading-relaxed">
                        {biz.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <a
                      href={biz.lineUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3 px-4 rounded-full text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-sm hover:opacity-90 transition"
                      style={{ backgroundColor: "#06C755" }}
                    >
                      <MessageCircle size={17} />
                      แอด LINE {biz.name}
                      <ArrowUpRight size={16} />
                    </a>

                    <div className="grid grid-cols-3 gap-2 text-[11px] font-bold">
                      <a
                        href={biz.tiktokUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="py-2 px-2 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-700 text-center hover:bg-slate-100 transition"
                      >
                        TikTok
                      </a>
                      <a
                        href={biz.facebookUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="py-2 px-2 rounded-xl bg-blue-50/70 border border-blue-100 text-blue-700 text-center hover:bg-blue-100/70 transition"
                      >
                        Facebook
                      </a>
                      <a
                        href={biz.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="py-2 px-2 rounded-xl bg-pink-50/70 border border-pink-100 text-pink-700 text-center hover:bg-pink-100/70 transition"
                      >
                        Instagram
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 3. COMPANY DETAILS GRID */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <a
            href={`tel:${PHONE}`}
            className="rounded-2xl bg-white border border-slate-200/80 p-5 shadow-xs hover:shadow-md transition space-y-2"
          >
            <div className="w-10 h-10 rounded-xl bg-[#e6f0f3] text-[#073b4c] flex items-center justify-center">
              <Phone size={20} />
            </div>
            <p className="text-xs font-bold text-slate-500">โทรศัพท์ (สายด่วน)</p>
            <p className="text-base font-extrabold text-[#073b4c]">{PHONE}</p>
          </a>

          <a
            href={`mailto:${EMAIL}`}
            className="rounded-2xl bg-white border border-slate-200/80 p-5 shadow-xs hover:shadow-md transition space-y-2"
          >
            <div className="w-10 h-10 rounded-xl bg-[#e6f0f3] text-[#073b4c] flex items-center justify-center">
              <Mail size={20} />
            </div>
            <p className="text-xs font-bold text-slate-500">อีเมลติดต่อ</p>
            <p className="text-base font-extrabold text-[#073b4c] break-all">
              {EMAIL}
            </p>
          </a>

          <div className="rounded-2xl bg-white border border-slate-200/80 p-5 shadow-xs space-y-2">
            <div className="w-10 h-10 rounded-xl bg-[#e6f0f3] text-[#073b4c] flex items-center justify-center">
              <MapPin size={20} />
            </div>
            <p className="text-xs font-bold text-slate-500">ที่ตั้งสำนักงาน</p>
            <p className="text-base font-extrabold text-[#073b4c]">
              กรุงเทพมหานคร, ประเทศไทย
            </p>
          </div>

          <a
            href={TIKTOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-2xl bg-white border border-slate-200/80 p-5 shadow-xs hover:shadow-md transition space-y-2"
          >
            <div className="w-10 h-10 rounded-xl bg-[#e6f0f3] text-[#073b4c] flex items-center justify-center">
              <Clock size={20} />
            </div>
            <p className="text-xs font-bold text-slate-500">เวลาทำการ</p>
            <p className="text-base font-extrabold text-[#073b4c]">
              จันทร์–ศุกร์: 09:00–18:00 น.
            </p>
          </a>
        </section>
      </div>
    </div>
  );
}
