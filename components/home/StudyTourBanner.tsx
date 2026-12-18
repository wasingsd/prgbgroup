"use client";
import { TRAVEL_CONTACT } from "@/lib/contact";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Briefcase, CheckCircle2, MessageCircle, FileText, Sparkles, Building2, ArrowRight } from "lucide-react";

interface StudyTourBannerProps {
  onInquire: () => void;
}

export const StudyTourBanner: React.FC<StudyTourBannerProps> = ({ onInquire }) => {
  const highlights = [
    "วางแผนเส้นทางเจาะลึก ศึกษาดูงานนวัตกรรม โรงงาน และมหาวิทยาลัยชั้นนำ",
    "ปรับแต่งโปรแกรมตามงบประมาณองค์กร คุมค่าใช้จ่ายได้ 100%",
    "รถโค้ชปรับอากาศ VIP หรือรถส่วนตัวพร้อมคนขับ ไกด์คนไทย และล่ามแปลภาษา",
    "ออกเอกสารราชการ ใบกำกับภาษีเต็มรูป และหนังสือรับรองการเดินทางครบถ้วน",
  ];

  return (
    <section className="my-14 rounded-3xl bg-gradient-to-r from-brand-navy via-brand-teal-dark to-brand-teal text-white p-6 sm:p-8 lg:p-10 shadow-xl relative overflow-hidden">
      {/* Decorative background circles */}
      <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 rounded-full bg-brand-aqua/20 blur-2xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 w-64 h-64 rounded-full bg-brand-gold/10 blur-xl pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Information Content */}
        <div className="lg:col-span-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-gold/20 text-brand-gold-light text-xs font-semibold mb-3 border border-brand-gold/30">
            <Building2 className="w-3.5 h-3.5 text-brand-gold" />
            <span>บริการพิเศษสำหรับหน่วยงาน องค์กร และกรุ๊ปเหมา</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight mb-3">
            รับจัดกรุ๊ปศึกษาดูงาน <br className="hidden sm:inline" />
            <span className="text-brand-aqua">& ทริปส่วนตัว VIP ทั่วโลก</span>
          </h2>

          <p className="text-sm sm:text-base text-gray-200 mb-6 max-w-2xl leading-relaxed">
            ตอบโจทย์ทั้งหน่วยงานภาครัฐ ภาคเอกชน และสถาบันการศึกษา ด้วยประสบการณ์จัดทริปเฉพาะทาง
            ดูแลแบบครบวงจร ตั้งแต่ขอวีซ่า บินตรง ที่พักระดับพรีเมียม จนถึงเอกสารสรุปโครงการ
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-7">
            {highlights.map((item, idx) => (
              <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-100">
                <CheckCircle2 className="w-4 h-4 text-brand-aqua flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/study-tour"
              className="px-6 py-3 rounded-full bg-brand-gold hover:bg-brand-gold-light text-brand-navy font-bold text-sm shadow-lg hover:shadow-xl transition-all flex items-center gap-2 group"
            >
              <span>ดูข้อมูลเรียนจีน & กรุ๊ปดูงาน</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <button
              onClick={onInquire}
              className="px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-medium text-sm backdrop-blur-sm transition-all flex items-center gap-2 border border-white/20"
            >
              <FileText className="w-4 h-4 text-brand-aqua" />
              <span>ขอใบเสนอราคาด่วน</span>
            </button>
            <a
              href={TRAVEL_CONTACT.lineHref}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-medium text-sm backdrop-blur-sm transition-all flex items-center gap-2 border border-white/20"
            >
              <MessageCircle className="w-4 h-4 text-emerald-300" />
              <span>LINE Official</span>
            </a>
          </div>
        </div>

        {/* Right Mascot Visual */}
        <div className="lg:col-span-4 flex justify-center lg:justify-end">
          <div className="relative">
            <div className="w-44 h-44 sm:w-56 sm:h-56 relative drop-shadow-2xl hover:scale-105 transition-transform duration-300">
              <Image
                src="/brand/mascot-study-tour.png"
                alt="PR Global Travel Study Tour Mascot"
                fill
                sizes="(max-width: 768px) 176px, 224px"
                className="object-contain"
              />
            </div>
            <div className="text-center mt-2">
              <span className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-[11px] font-semibold text-white">
                พร้อมดูแลและวางแผนทุกขั้นตอน
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
