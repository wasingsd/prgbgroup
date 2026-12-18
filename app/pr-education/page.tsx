"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Building2,
  Calculator,
  Calendar,
  CheckCircle2,
  Compass,
  Eye,
  FileText,
  Gem,
  GraduationCap,
  HeartHandshake,
  Home,
  Languages,
  Mail,
  MapPin,
  MessageCircle,
  Plane,
  Presentation,
  School,
  Search,
  Send,
  Settings,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  Snowflake,
  Target,
  Trophy,
  Users,
  Video,
  X,
} from "lucide-react";
import LogoEducationFull from "@/app/assets/images/logo-education-full.png";
import EduHeroBg from "@/app/assets/images/edu-hero-bg.jpg";
import MascotEducationHero from "@/app/assets/images/mascot-education-hero.png";
import MascotEducationBook from "@/app/assets/images/mascot-education-book.png";
import MascotEducationWelcome from "@/app/assets/images/mascot-education-welcome.jpg";
import MascotEducationCalculator from "@/app/assets/images/mascot-education-calculator.jpg";
import EducationPosterGallery from "@/components/EducationPosterGallery";
import {
  PR_EDU_BRAND,
  educationActivities,
  educationArticles,
  scholarshipUpdates,
  servicePackages,
  studentJourneySteps,
  studyDestinations,
  universityPrograms,
  upcomingIntakes,
} from "@/app/data/education";
import { EDU_LINE_URL, PHONE } from "@/app/utils/site";

const featureStripItems = [
  { icon: GraduationCap, title: "แนะนำหลักสูตร", sub: "หลากหลายระดับ" },
  { icon: Building2, title: "คัดเลือกมหาวิทยาลัย", sub: "ที่เหมาะกับคุณ" },
  {
    icon: Award,
    title: "สมัครทุนการศึกษา",
    sub: "ทั้งทุนรัฐบาลและทุนมหาวิทยาลัย",
  },
  { icon: FileText, title: "ดูแลเอกสาร-วีซ่า", sub: "ครบทุกขั้นตอน" },
  { icon: Users, title: "ดูแลตลอดการเรียน", sub: "ในประเทศจีน" },
];

const journeyIcons = [
  MessageCircle,
  Building2,
  FileText,
  ShieldCheck,
  Mail,
  BookOpen,
  Plane,
  HeartHandshake,
];

const activityIcons = [
  GraduationCap,
  Sun,
  Snowflake,
  Users,
  BookOpen,
  Home,
  Video,
  School,
];

export default function PrEducationPage() {
  // University Finder state
  const [cityFilter, setCityFilter] = useState("");
  const [levelFilter, setLevelFilter] = useState("");
  const [majorFilter, setMajorFilter] = useState("");
  const [budgetFilter, setBudgetFilter] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  // Interactive Budget Calculator state
  const [calcOpen, setCalcOpen] = useState(false);
  const [tuition, setTuition] = useState(80000);
  const [dorm, setDorm] = useState(30000);
  const [living, setLiving] = useState(96000);
  const [travel, setTravel] = useState(15000);
  const [otherCost, setOtherCost] = useState(10000);

  // Package detail modal
  const [selectedPkg, setSelectedPkg] = useState<
    (typeof servicePackages)[number] | null
  >(null);

  const totalBudget = tuition + dorm + living + travel + otherCost;

  const filteredPrograms = useMemo(() => {
    return universityPrograms.filter((p) => {
      if (cityFilter && p.city !== cityFilter) return false;
      if (levelFilter && p.level !== levelFilter) return false;
      if (majorFilter && !p.major.includes(majorFilter)) return false;
      if (budgetFilter && p.budgetRange !== budgetFilter) return false;
      return true;
    });
  }, [cityFilter, levelFilter, majorFilter, budgetFilter]);

  const handleCitySelect = (cityTh: string) => {
    setCityFilter(cityTh);
    setHasSearched(true);
    const el = document.getElementById("university-finder");
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <div className="edu-theme bg-[#faf5ff] text-[#2d1646] pb-12">
      {/* 1. HERO BANNER */}
      <section className="relative overflow-hidden border-b border-purple-200/70">
        <Image
          src={EduHeroBg}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#f8effc]/92 via-[#f8effc]/65 to-transparent"
        />

        <div className="site-container relative py-10 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap sm:inline-flex items-center gap-2.5 sm:gap-3 max-w-full bg-white/85 backdrop-blur-sm px-3.5 py-2.5 rounded-2xl border border-purple-200 shadow-sm">
                <div className="relative w-32 h-9 sm:w-36 sm:h-10 flex-shrink-0">
                  <Image
                    src={LogoEducationFull}
                    alt={PR_EDU_BRAND.nameEn}
                    fill
                    priority
                    sizes="144px"
                    className="object-contain"
                  />
                </div>
                <span className="hidden sm:inline-block h-6 w-px bg-purple-200 flex-shrink-0" />
                <span className="text-xs font-semibold text-purple-800 leading-snug">
                  เปิดประตูการศึกษา สู่อนาคตไร้พรมแดน
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight text-[#4a148c]">
                อนาคตของคุณ
                <br />
                <span className="text-[#6a1b9a]">
                  อาจเริ่มต้นที่ประเทศจีน
                </span>
              </h1>

              <p className="text-lg sm:text-xl font-bold italic text-[#ad1457]">
                {PR_EDU_BRAND.taglineEn}
              </p>

              <div className="flex flex-wrap items-center gap-4 text-sm sm:text-base font-bold text-[#4a148c]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-5 h-5 text-[#7b1fa2]" />
                  เรียนต่อจีน
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-5 h-5 text-[#7b1fa2]" />
                  สมัครทุน
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-5 h-5 text-[#7b1fa2]" />
                  ดูแลครบวงจร
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={EDU_LINE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-[#ec407a] to-[#ab47bc] text-white font-bold text-sm shadow-md hover:opacity-95 transition"
                >
                  <MessageCircle className="w-4 h-4" />
                  ปรึกษาเรียนต่อฟรี
                </a>
                <a
                  href="#university-finder"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-[#4a148c] border border-purple-200 font-bold text-sm shadow-sm hover:bg-purple-50 transition"
                >
                  <Search className="w-4 h-4" />
                  ค้นหามหาวิทยาลัย
                </a>
                <a
                  href={EDU_LINE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-[#4a148c] border border-purple-200 font-bold text-sm shadow-sm hover:bg-purple-50 transition"
                >
                  <Send className="w-4 h-4" />
                  สมัครเรียน
                </a>
              </div>
            </div>

            {/* Right Mascot */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-72 h-72 sm:w-88 sm:h-88">
                <Image
                  src={MascotEducationHero}
                  alt="มาสคอต PR Education สวมหมวกรับปริญญา"
                  fill
                  priority
                  sizes="(max-width: 1024px) 288px, 352px"
                  className="object-contain drop-shadow-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="site-container space-y-8 -mt-5 relative z-10">
        {/* 2. 5-COLUMN FEATURE STRIP */}
        <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 bg-white rounded-2xl p-4 shadow-sm border border-purple-100">
          {featureStripItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-purple-50/70 transition"
              >
                <div className="w-10 h-10 rounded-xl bg-purple-100 text-[#6a1b9a] flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-bold text-[#4a148c] leading-snug">
                    {item.title}
                  </p>
                  <p className="text-[11px] sm:text-xs text-purple-700/80 leading-snug">
                    {item.sub}
                  </p>
                </div>
              </div>
            );
          })}
        </section>

        {/* 3. ABOUT US + VISION / MISSION / CORE VALUES */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* About Card */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-purple-100 shadow-sm flex flex-col sm:flex-row items-center gap-5">
            <div className="w-36 h-36 sm:w-40 sm:h-40 relative flex-shrink-0 rounded-2xl overflow-hidden bg-white">
              <Image
                src={MascotEducationWelcome}
                alt="มาสคอต PR Education ต้อนรับอย่างอบอุ่น"
                fill
                sizes="160px"
                className="object-contain mix-blend-multiply"
              />
            </div>
            <div className="space-y-2.5 text-center sm:text-left">
              <div>
                <h2 className="text-xl font-extrabold text-[#4a148c]">
                  เกี่ยวกับเรา
                </h2>
                <p className="text-xs font-bold text-purple-600 uppercase tracking-wide">
                  About Us
                </p>
              </div>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                <strong>PR Global Education Group</strong>{" "}
                ผู้เชี่ยวชาญด้านการแนะแนวและดำเนินการศึกษาต่อประเทศจีนแบบครบวงจร
                เพื่อเปิดโอกาสทางการศึกษาและสร้างประสบการณ์ระดับนานาชาติให้กับนักเรียนไทย
              </p>
              <a
                href={EDU_LINE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-[#7b1fa2] to-[#ab47bc] text-white text-xs font-bold hover:opacity-95 transition"
              >
                รู้จักเรามากขึ้น
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Vision / Mission / Core Values */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white rounded-3xl p-5 border border-purple-100 shadow-sm text-center flex flex-col items-center justify-center gap-2.5">
              <div className="w-12 h-12 rounded-2xl bg-purple-100 text-[#6a1b9a] flex items-center justify-center">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="text-base font-extrabold text-[#4a148c]">
                วิสัยทัศน์
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                เป็นผู้นำด้านการศึกษาต่อจีนที่ได้รับความไว้วางใจ
              </p>
            </div>

            <div className="bg-white rounded-3xl p-5 border border-purple-100 shadow-sm text-center flex flex-col items-center justify-center gap-2.5">
              <div className="w-12 h-12 rounded-2xl bg-pink-100 text-[#ad1457] flex items-center justify-center">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-base font-extrabold text-[#4a148c]">
                พันธกิจ
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                ส่งมอบโอกาสทางการศึกษาคุณภาพ และการดูแลครบวงจร
              </p>
            </div>

            <div className="bg-white rounded-3xl p-5 border border-purple-100 shadow-sm text-center flex flex-col items-center justify-center gap-2.5">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center">
                <Gem className="w-6 h-6" />
              </div>
              <h3 className="text-base font-extrabold text-[#4a148c]">
                ค่านิยมองค์กร
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                เชื่อถือได้ ใส่ใจ มืออาชีพ สร้างคุณค่าอย่างยั่งยืน
              </p>
            </div>
          </div>
        </section>

        {/* 4. EDUCATION PROGRAMS: UNIVERSITY FINDER + SCHOLARSHIPS + UPCOMING INTAKE */}
        <section id="university-finder" className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#6a1b9a] text-white flex items-center justify-center">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#4a148c]">
                หลักสูตรการศึกษา
              </h2>
              <p className="text-xs text-purple-700">
                Education Programs · หลากหลายหลักสูตร ตอบโจทย์ทุกเป้าหมาย
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* University Finder */}
            <div className="lg:col-span-4 bg-white rounded-3xl p-5 border border-purple-100 shadow-sm flex flex-col justify-between space-y-4">
              <div>
                <h3 className="text-lg font-extrabold text-[#4a148c]">
                  ค้นหามหาวิทยาลัย
                </h3>
                <p className="text-xs text-purple-600 font-semibold">
                  University Finder
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <select
                  aria-label="เลือกเมือง"
                  value={cityFilter}
                  onChange={(e) => setCityFilter(e.target.value)}
                  className="w-full rounded-xl border border-purple-200 bg-purple-50/40 px-3 py-2 text-xs font-semibold text-[#4a148c] focus:outline-none focus:ring-2 focus:ring-purple-400"
                >
                  <option value="">เมือง (ทั้งหมด)</option>
                  <option value="ปักกิ่ง">ปักกิ่ง</option>
                  <option value="เซี่ยงไฮ้">เซี่ยงไฮ้</option>
                  <option value="กวางโจว">กวางโจว</option>
                  <option value="หางโจว">หางโจว</option>
                  <option value="เฉิงตู">เฉิงตู</option>
                  <option value="ฉงชิ่ง">ฉงชิ่ง</option>
                </select>

                <select
                  aria-label="เลือกระดับการศึกษา"
                  value={levelFilter}
                  onChange={(e) => setLevelFilter(e.target.value)}
                  className="w-full rounded-xl border border-purple-200 bg-purple-50/40 px-3 py-2 text-xs font-semibold text-[#4a148c] focus:outline-none focus:ring-2 focus:ring-purple-400"
                >
                  <option value="">ระดับการศึกษา</option>
                  <option value="คอร์สภาษาจีน">คอร์สภาษาจีน</option>
                  <option value="ปริญญาตรี">ปริญญาตรี</option>
                  <option value="ปริญญาโท">ปริญญาโท</option>
                </select>

                <select
                  aria-label="เลือกสาขาวิชา"
                  value={majorFilter}
                  onChange={(e) => setMajorFilter(e.target.value)}
                  className="w-full rounded-xl border border-purple-200 bg-purple-50/40 px-3 py-2 text-xs font-semibold text-[#4a148c] focus:outline-none focus:ring-2 focus:ring-purple-400"
                >
                  <option value="">สาขาวิชา</option>
                  <option value="ภาษาจีน">ภาษาจีนและวัฒนธรรม</option>
                  <option value="บริหาร">บริหารธุรกิจ / การค้า</option>
                  <option value="เทคโนโลยี">เทคโนโลยี / AI</option>
                  <option value="วิศวกรรม">วิศวกรรม / โลจิสติกส์</option>
                  <option value="แพทยศาสตร์">แพทยศาสตร์</option>
                </select>

                <select
                  aria-label="เลือกงบประมาณ"
                  value={budgetFilter}
                  onChange={(e) => setBudgetFilter(e.target.value)}
                  className="w-full rounded-xl border border-purple-200 bg-purple-50/40 px-3 py-2 text-xs font-semibold text-[#4a148c] focus:outline-none focus:ring-2 focus:ring-purple-400"
                >
                  <option value="">งบประมาณ</option>
                  <option value="ไม่เกิน 150,000 บาท/ปี">
                    ไม่เกิน 150,000 บาท/ปี
                  </option>
                  <option value="150,000 - 250,000 บาท/ปี">
                    150,000 - 250,000 บาท/ปี
                  </option>
                </select>
              </div>

              <button
                type="button"
                onClick={() => setHasSearched(true)}
                className="w-full py-2.5 rounded-full bg-gradient-to-r from-[#6a1b9a] to-[#ab47bc] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm hover:opacity-95 transition"
              >
                <Search className="w-4 h-4" />
                ค้นหามหาวิทยาลัย
              </button>
            </div>

            {/* Scholarship Update */}
            <div className="lg:col-span-4 bg-white rounded-3xl p-5 border border-purple-100 shadow-sm flex flex-col justify-between space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center">
                  <Trophy className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-[#4a148c]">
                    อัปเดตทุนการศึกษา
                  </h3>
                  <p className="text-xs text-purple-600 font-semibold">
                    Scholarship Update
                  </p>
                </div>
              </div>

              <ul className="space-y-2.5">
                {scholarshipUpdates.map((item) => (
                  <li
                    key={item.title}
                    className="flex items-center justify-between gap-2 text-xs sm:text-sm py-1.5 border-b border-purple-50 last:border-0"
                  >
                    <span className="inline-flex items-center gap-2 font-semibold text-gray-800">
                      <CheckCircle2 className="w-4 h-4 text-[#7b1fa2] flex-shrink-0" />
                      {item.title}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold whitespace-nowrap ${
                        item.tone === "open"
                          ? "bg-emerald-100 text-emerald-700"
                          : item.tone === "active"
                            ? "bg-amber-100 text-amber-800"
                            : "bg-purple-100 text-purple-700"
                      }`}
                    >
                      {item.status}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href={EDU_LINE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 rounded-full bg-[#7b1fa2] text-white font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-[#6a1b9a] transition"
              >
                ดูรายละเอียดทุนทั้งหมด
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Upcoming Intake */}
            <div className="lg:col-span-4 bg-white rounded-3xl p-5 border border-purple-100 shadow-sm flex flex-col justify-between space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-purple-100 text-[#6a1b9a] flex items-center justify-center">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-[#4a148c]">
                    รอบเปิดรับสมัคร
                  </h3>
                  <p className="text-xs text-purple-600 font-semibold">
                    (Upcoming Intake)
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {upcomingIntakes.map((intake) => (
                  <div
                    key={intake.term}
                    className="p-3.5 rounded-2xl bg-purple-50/70 border border-purple-100 flex items-center justify-between gap-2"
                  >
                    <div>
                      <p className="text-xs sm:text-sm font-extrabold text-[#4a148c]">
                        {intake.term}
                      </p>
                      <p className="text-[11px] text-purple-700 font-semibold">
                        {intake.termEn}
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-white border border-purple-200 text-[11px] font-bold text-gray-700 whitespace-nowrap">
                      {intake.deadline}
                    </span>
                  </div>
                ))}
              </div>

              <a
                href={EDU_LINE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 rounded-full bg-[#7b1fa2] text-white font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-[#6a1b9a] transition"
              >
                ดูปฏิทินการรับสมัครทั้งหมด
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Search Results Drawer when user clicks Search or City */}
          {hasSearched && (
            <div className="bg-white rounded-3xl p-5 border border-purple-200 shadow-sm space-y-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-extrabold text-[#4a148c]">
                  ผลการค้นหามหาวิทยาลัย ({filteredPrograms.length} แห่ง)
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setCityFilter("");
                    setLevelFilter("");
                    setMajorFilter("");
                    setBudgetFilter("");
                    setHasSearched(false);
                  }}
                  className="text-xs font-bold text-purple-700 hover:underline"
                >
                  ล้างตัวกรอง
                </button>
              </div>
              {filteredPrograms.length === 0 ? (
                <p className="text-xs sm:text-sm text-gray-600">
                  ไม่พบหลักสูตรที่ตรงกับเงื่อนไขทั้งหมด
                  สามารถทักทีมแนะแนวเพื่อจัดหาหลักสูตรเฉพาะทางได้ฟรีทาง LINE
                </p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {filteredPrograms.map((prog) => (
                    <div
                      key={prog.id}
                      className="p-4 rounded-2xl bg-purple-50/50 border border-purple-100 space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-purple-200/70 text-[#4a148c]">
                          {prog.city} · {prog.level}
                        </span>
                        {prog.scholarshipAvailable && (
                          <span className="text-[11px] font-bold text-emerald-700">
                            มีทุนสนับสนุน
                          </span>
                        )}
                      </div>
                      <h4 className="text-sm font-extrabold text-[#4a148c]">
                        {prog.university}
                      </h4>
                      <p className="text-xs text-gray-600">{prog.major}</p>
                      <p className="text-xs text-gray-500">{prog.highlight}</p>
                      <p className="text-xs font-bold text-[#ad1457] pt-1">
                        ค่าเล่าเรียนประมาณ{" "}
                        {prog.tuitionPerYear.toLocaleString()} บาท/ปี
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </section>

        {/* 5. OUR SERVICES & 8-STEP STUDENT JOURNEY */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-3 bg-white rounded-3xl p-5 border border-purple-100 shadow-sm flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-purple-100 text-[#6a1b9a] flex items-center justify-center">
                  <Settings className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-extrabold text-[#4a148c]">
                    บริการของเรา
                  </h2>
                  <p className="text-xs font-semibold text-purple-600">
                    Our Services
                  </p>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                บริการครบวงจร ตั้งแต่ให้คำปรึกษา จนถึงดูแลหลังเดินทาง
              </p>
            </div>
            <a
              href="#service-packages"
              className="w-full py-2.5 rounded-full bg-[#7b1fa2] text-white font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-[#6a1b9a] transition"
            >
              ดูบริการทั้งหมด
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="lg:col-span-9 bg-white rounded-3xl p-5 sm:p-6 border border-purple-100 shadow-sm space-y-5">
            <div>
              <h3 className="text-lg font-extrabold text-[#4a148c]">
                เส้นทางเรียนต่อกับเรา
              </h3>
              <p className="text-xs font-semibold text-purple-600">
                Student Journey
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:flex lg:items-stretch lg:justify-between gap-x-2 gap-y-5 pt-2">
              {studentJourneySteps.map((s, idx) => {
                const Icon = journeyIcons[idx];
                return (
                  <React.Fragment key={s.step}>
                    <div className="relative flex-1 min-w-0 flex flex-col items-center justify-center text-center gap-2.5 pt-6 pb-3.5 px-2 rounded-2xl bg-gradient-to-b from-[#fcf9ff] to-[#f3e8ff]/75 border border-purple-100 shadow-[0_2px_10px_rgba(106,27,154,0.04)]">
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-gradient-to-b from-[#9c27b0] to-[#6a1b9a] text-white text-xs font-extrabold flex items-center justify-center shadow-sm">
                        {s.step}
                      </span>
                      <Icon
                        className="w-7 h-7 text-[#7b1fa2]"
                        strokeWidth={1.75}
                      />
                      <p className="text-[11px] font-bold text-[#2d1646] whitespace-pre-line leading-snug">
                        {s.title}
                      </p>
                    </div>
                    {idx < studentJourneySteps.length - 1 && (
                      <div
                        aria-hidden="true"
                        className="hidden lg:flex items-center justify-center text-[#7b1fa2] flex-shrink-0"
                      >
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. SERVICE PACKAGES & BUDGET CALCULATOR */}
        <section
          id="service-packages"
          className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
        >
          {/* Packages */}
          <div className="lg:col-span-6 bg-white rounded-3xl p-5 border border-purple-100 shadow-sm flex flex-col justify-between space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-pink-100 text-[#ad1457] flex items-center justify-center">
                <Briefcase className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-extrabold text-[#4a148c]">
                  แพ็กเกจบริการ
                </h2>
                <p className="text-xs font-semibold text-purple-600">
                  Service Packages
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {servicePackages.map((pkg) => (
                <button
                  key={pkg.id}
                  type="button"
                  onClick={() => setSelectedPkg(pkg)}
                  className={`relative text-left rounded-2xl p-4 border transition hover:shadow-md ${
                    pkg.popular
                      ? "bg-gradient-to-b from-pink-50 to-white border-pink-300 shadow-sm"
                      : "bg-purple-50/40 border-purple-100"
                  }`}
                >
                  {pkg.popular && (
                    <span className="absolute -top-2.5 right-3 px-2.5 py-0.5 rounded-full bg-[#e91e63] text-white text-[10px] font-extrabold">
                      ยอดนิยม
                    </span>
                  )}
                  <p className="text-xs font-bold text-gray-600">{pkg.tier}</p>
                  <p className="text-sm font-extrabold text-[#4a148c]">
                    {pkg.name}
                  </p>
                  <p className="text-lg font-extrabold text-[#ad1457] mt-2">
                    {pkg.price}{" "}
                    <span className="text-xs font-bold text-gray-600">บาท</span>
                  </p>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setSelectedPkg(servicePackages[1])}
              className="w-full py-2.5 rounded-full bg-[#7b1fa2] text-white font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-[#6a1b9a] transition"
            >
              ดูรายละเอียดแพ็กเกจ
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Budget Calculator */}
          <div className="lg:col-span-6 bg-white rounded-3xl p-5 border border-purple-100 shadow-sm flex flex-col justify-between space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-purple-100 text-[#6a1b9a] flex items-center justify-center">
                <Calculator className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-extrabold text-[#4a148c]">
                  คำนวณค่าใช้จ่ายเรียนต่อจีน
                </h2>
                <p className="text-xs font-semibold text-purple-600">
                  Budget Calculator · ประมาณการค่าใช้จ่าย 12 เดือน
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
              <div className="sm:col-span-5 flex flex-col items-center gap-2">
                <div className="w-28 h-28 relative rounded-2xl overflow-hidden bg-white">
                  <Image
                    src={MascotEducationCalculator}
                    alt="มาสคอต PR Education ถือเครื่องคิดเลข"
                    fill
                    sizes="112px"
                    className="object-contain mix-blend-multiply"
                  />
                </div>
                <div className="w-full rounded-2xl bg-gradient-to-r from-[#7b1fa2] to-[#ab47bc] text-white px-4 py-2.5 text-center shadow-sm">
                  <p className="text-[11px] font-semibold opacity-90">
                    รวมประมาณ
                  </p>
                  <p className="text-xl font-extrabold">
                    {totalBudget.toLocaleString()} บาท
                  </p>
                </div>
              </div>

              <div className="sm:col-span-7 space-y-2 text-xs sm:text-sm">
                {[
                  { label: "ค่าเทอม", value: tuition, color: "bg-purple-600" },
                  { label: "ค่าหอพัก", value: dorm, color: "bg-pink-500" },
                  {
                    label: "ค่าครองชีพ",
                    value: living,
                    color: "bg-amber-500",
                  },
                  {
                    label: "ค่าเดินทาง",
                    value: travel,
                    color: "bg-emerald-500",
                  },
                  { label: "อื่น ๆ", value: otherCost, color: "bg-sky-500" },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between py-1 border-b border-purple-50 last:border-0"
                  >
                    <span className="inline-flex items-center gap-2 font-semibold text-gray-700">
                      <span className={`w-2 h-2 rounded-full ${row.color}`} />
                      {row.label}
                    </span>
                    <span className="font-extrabold text-[#4a148c]">
                      {row.value.toLocaleString()} บาท
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setCalcOpen((v) => !v)}
              className="w-full py-2.5 rounded-full bg-gradient-to-r from-[#7b1fa2] to-[#ab47bc] text-white font-bold text-xs flex items-center justify-center gap-1.5 hover:opacity-95 transition"
            >
              {calcOpen
                ? "ซ่อนตัวปรับงบประมาณ"
                : "ลองคำนวณงบประมาณของคุณ"}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            {calcOpen && (
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-2 border-t border-purple-100">
                {[
                  { label: "ค่าเทอม", val: tuition, set: setTuition },
                  { label: "ค่าหอพัก", val: dorm, set: setDorm },
                  { label: "ค่าครองชีพ", val: living, set: setLiving },
                  { label: "ค่าเดินทาง", val: travel, set: setTravel },
                  { label: "อื่น ๆ", val: otherCost, set: setOtherCost },
                ].map((field) => (
                  <label key={field.label} className="block text-[11px] font-bold text-[#4a148c]">
                    {field.label}
                    <input
                      type="number"
                      step={5000}
                      min={0}
                      value={field.val}
                      onChange={(e) =>
                        field.set(Math.max(0, Number(e.target.value) || 0))
                      }
                      className="mt-1 w-full rounded-xl border border-purple-200 px-2 py-1.5 text-xs font-semibold text-gray-800"
                    />
                  </label>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 7. STUDY DESTINATIONS */}
        <section className="bg-white rounded-3xl p-5 border border-purple-100 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-pink-100 text-[#ad1457] flex items-center justify-center">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-extrabold text-[#4a148c]">
                  เมืองน่าเรียนในจีน
                </h2>
                <p className="text-xs font-semibold text-purple-600">
                  Study Destinations
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleCitySelect("")}
              className="px-4 py-1.5 rounded-full bg-[#7b1fa2] text-white text-xs font-bold inline-flex items-center gap-1 hover:bg-[#6a1b9a] transition"
            >
              ดูทุกเมือง
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {studyDestinations.map((city) => (
              <button
                key={city.id}
                type="button"
                onClick={() => handleCitySelect(city.nameTh)}
                className="group text-center rounded-2xl overflow-hidden border border-purple-100 bg-white hover:shadow-md transition"
              >
                <div className="relative h-44 sm:h-48 w-full overflow-hidden bg-purple-100">
                  <Image
                    src={city.image}
                    alt={`${city.nameTh} (${city.nameEn})`}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 17vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-3">
                  <p className="text-sm font-extrabold text-[#4a148c]">
                    {city.nameTh}
                  </p>
                  <p className="text-[11px] font-semibold text-purple-600">
                    {city.nameEn}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* 8. EVENTS & STUDY TOUR + CAMP POSTERS */}
        <section className="bg-white rounded-3xl p-5 border border-purple-100 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-purple-100 text-[#6a1b9a] flex items-center justify-center">
                <Presentation className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-extrabold text-[#4a148c]">
                  กิจกรรมและทริปการศึกษา
                </h2>
                <p className="text-xs font-semibold text-purple-600">
                  Events &amp; Study Tour
                </p>
              </div>
            </div>
            <a
              href="#edu-camp-posters"
              className="px-4 py-1.5 rounded-full bg-[#7b1fa2] text-white text-xs font-bold inline-flex items-center gap-1 hover:bg-[#6a1b9a] transition"
            >
              ดูตารางกิจกรรมทั้งหมด
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {educationActivities.map((act, idx) => {
              const Icon = activityIcons[idx];
              return (
                <div
                  key={act.id}
                  className="p-3 rounded-2xl bg-purple-50/60 border border-purple-100 text-center flex flex-col items-center gap-2"
                >
                  <div className="w-9 h-9 rounded-xl bg-white text-[#6a1b9a] border border-purple-100 flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </div>
                  <p className="text-xs font-extrabold text-[#4a148c] leading-tight">
                    {act.title}
                  </p>
                  <p className="text-[11px] text-gray-600 leading-snug">
                    {act.subtitle}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Camp Posters Showcase */}
        <section id="edu-camp-posters" className="bg-white rounded-3xl p-5 border border-purple-100 shadow-sm">
          <div className="mb-4">
            <h2 className="text-lg font-extrabold text-[#4a148c]">
              โปรแกรม Summer Camp &amp; Study Tour ที่เปิดรับสมัคร
            </h2>
            <p className="text-xs text-purple-600 font-semibold">
              คลิกที่โปสเตอร์เพื่อดูรายละเอียดค่าใช้จ่ายและกำหนดการ
            </p>
          </div>
          <EducationPosterGallery />
        </section>

        {/* 9. STUDENT REVIEWS & LATEST ARTICLES */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Student Review */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-5 border border-purple-100 shadow-sm space-y-4">
            <div>
              <h2 className="text-lg font-extrabold text-[#4a148c]">
                รีวิวจากนักเรียน
              </h2>
              <p className="text-xs font-semibold text-purple-600">
                Student Reviews
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 items-center bg-purple-50/50 rounded-2xl p-4 border border-purple-100">
              <div className="w-full sm:w-36 h-28 rounded-xl bg-gradient-to-br from-purple-700 to-pink-600 text-white flex flex-col items-center justify-center flex-shrink-0">
                <Sparkles className="w-7 h-7 mb-1" />
                <span className="text-xs font-bold">Student Story</span>
              </div>
              <div className="space-y-2">
                <p className="text-xs sm:text-sm font-medium text-gray-800 leading-relaxed">
                  &ldquo;PR Education ดูแลดีมาก ตั้งแต่เริ่มต้นจนถึงวันเดินทาง
                  ตอนนี้เรียนที่จีนแล้ว สนุกและได้ประสบการณ์ใหม่เยอะค่ะ&rdquo;
                </p>
                <div className="flex items-center gap-1 text-amber-400">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Latest Articles */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-5 border border-purple-100 shadow-sm space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-extrabold text-[#4a148c]">
                  บทความแนะนำ
                </h2>
                <p className="text-xs font-semibold text-purple-600">
                  Latest Articles
                </p>
              </div>
              <a
                href={EDU_LINE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-1.5 rounded-full bg-[#7b1fa2] text-white text-xs font-bold inline-flex items-center gap-1 hover:bg-[#6a1b9a] transition"
              >
                ดูบทความทั้งหมด
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {educationArticles.map((art) => (
                <div
                  key={art.id}
                  className="p-4 rounded-2xl bg-purple-50/50 border border-purple-100 flex flex-col justify-between gap-2"
                >
                  <div className="space-y-1.5">
                    <span className="inline-block px-2 py-0.5 rounded-full bg-purple-200/70 text-[#4a148c] text-[10px] font-bold">
                      {art.tag} · {art.readTime}
                    </span>
                    <h3 className="text-sm font-extrabold text-[#4a148c]">
                      {art.title}
                    </h3>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      {art.summary}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 10. BOTTOM CTA BANNER */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#8e24aa] via-[#ab47bc] to-[#ec407a] text-white p-6 sm:p-8 shadow-md">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
              <div className="w-28 h-28 relative flex-shrink-0">
                <Image
                  src={MascotEducationBook}
                  alt="มาสคอต PR Education พร้อมให้คำปรึกษา"
                  fill
                  sizes="112px"
                  className="object-contain drop-shadow-lg"
                />
              </div>
              <div className="space-y-1.5">
                <h2 className="text-xl sm:text-2xl font-extrabold leading-snug">
                  พร้อมเริ่มต้นเส้นทางเรียนต่อจีนไปกับเราแล้วหรือยัง?
                </h2>
                <p className="text-xs sm:text-sm text-purple-100">
                  ปรึกษาทีมงาน {PR_EDU_BRAND.nameTh} ฟรี · โทร {PHONE}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-2.5">
              <a
                href={EDU_LINE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#6a1b9a] font-bold text-xs sm:text-sm shadow hover:bg-purple-50 transition"
              >
                <MessageCircle className="w-4 h-4" />
                ปรึกษาเรียนต่อฟรี
              </a>
              <a
                href="#university-finder"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/15 border border-white/40 text-white font-bold text-xs sm:text-sm hover:bg-white/25 transition"
              >
                <Search className="w-4 h-4" />
                ค้นหามหาวิทยาลัย
              </a>
              <a
                href={EDU_LINE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#ffd700] text-[#4a148c] font-extrabold text-xs sm:text-sm shadow hover:bg-amber-300 transition"
              >
                <Send className="w-4 h-4" />
                สมัครเรียน
              </a>
            </div>
          </div>
        </section>
      </div>

      {/* Package Detail Modal */}
      {selectedPkg && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={() => setSelectedPkg(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-purple-600">
                  {selectedPkg.tier}
                </p>
                <h3 className="text-xl font-extrabold text-[#4a148c]">
                  {selectedPkg.name} · {selectedPkg.price} บาท
                </h3>
              </div>
              <button
                type="button"
                aria-label="ปิดหน้าต่าง"
                onClick={() => setSelectedPkg(null)}
                className="w-8 h-8 rounded-full bg-purple-50 text-purple-800 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <ul className="space-y-2 text-sm text-gray-700">
              {selectedPkg.features.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#7b1fa2] mt-0.5 flex-shrink-0" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <a
              href={EDU_LINE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 rounded-full bg-[#7b1fa2] text-white font-bold text-sm flex items-center justify-center gap-2 hover:bg-[#6a1b9a] transition"
            >
              <MessageCircle className="w-4 h-4" />
              เลือกแพ็กเกจนี้ทาง LINE
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
