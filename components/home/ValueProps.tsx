"use client";

import React from "react";
import { ShieldCheck, HeartHandshake, Sparkles, Clock, CheckCircle } from "lucide-react";

export const ValueProps: React.FC = () => {
  const props = [
    {
      icon: HeartHandshake,
      title: "เที่ยวสบาย ไร้กังวล",
      desc: "จัดโปรแกรมสมดุล ไม่เร่งรีบ บินสายการบินชั้นนำ พักโรงแรม 4-5 ดาว ใจกลางเมือง",
      bgColor: "bg-brand-mint/50",
      iconColor: "text-brand-teal",
    },
    {
      icon: Sparkles,
      title: "โปรแกรมตรงปก ไม่มีหมกเม็ด",
      desc: "ระบุรายการอาหาร ที่พัก ค่าเข้าชม และเงื่อนไขชัดเจน ไม่มีเก็บเพิ่มหน้างาน",
      bgColor: "bg-brand-cream",
      iconColor: "text-brand-gold",
    },
    {
      icon: Clock,
      title: "ดูแลใกล้ชิดตลอด 24 ชั่วโมง",
      desc: "ทีมงานคนไทยและมัคคุเทศก์มืออาชีพคอยอำนวยความสะดวก ประสานงาน และแก้ปัญหาทันที",
      bgColor: "bg-brand-mint/50",
      iconColor: "text-brand-teal",
    },
    {
      icon: ShieldCheck,
      title: "มั่นใจ ปลอดภัย ถูกต้องตามกฎหมาย",
      desc: "จดทะเบียนนิติบุคคล มีใบอนุญาต ททท. ชัดเจน พร้อมประกันอุบัติเหตุคุ้มครองทุกที่นั่ง",
      bgColor: "bg-blue-50/60",
      iconColor: "text-brand-navy",
    },
  ];

  return (
    <section className="my-14">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="text-xs font-bold text-brand-teal uppercase tracking-wider bg-brand-mint/60 px-3 py-1 rounded-full">
          ทำไมต้องเลือกเดินทางกับเรา
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-navy mt-3 tracking-tight">
          มาตรฐานความประทับใจ ที่นักเดินทางไว้วางใจ
        </h2>
        <p className="text-sm text-brand-muted mt-2">
          มุ่งมั่นมอบประสบการณ์การเดินทางที่ดีที่สุด ดูแลคุณตั้งแต่ก้าวแรกจนกลับถึงบ้าน
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {props.map((p, idx) => {
          const Icon = p.icon;
          return (
            <div
              key={idx}
              className={`p-6 rounded-2xl border border-brand-border/70 ${p.bgColor} shadow-sm hover:shadow-md transition-all flex flex-col justify-between`}
            >
              <div>
                <div className={`w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center mb-4 ${p.iconColor}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-brand-navy mb-2">{p.title}</h3>
                <p className="text-xs text-brand-muted leading-relaxed">{p.desc}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-gray-200/40 flex items-center gap-1.5 text-[11px] font-semibold text-brand-teal">
                <CheckCircle className="w-3.5 h-3.5 text-brand-teal" />
                <span>รับรองมาตรฐาน</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
