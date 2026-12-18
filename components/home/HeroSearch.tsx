"use client";

import React, { useState } from "react";
import Image from "next/image";
import { CatalogQuery, TourFilters } from "@/types/tour";
import {
  Search,
  Calendar,
  Users,
  MapPin,
  Sparkles,
  Compass,
  GraduationCap,
  Car,
  Plane,
  Snowflake,
} from "lucide-react";

interface HeroSearchProps {
  onSearch: (query: CatalogQuery) => void;
  filters?: TourFilters;
}

export const HeroSearch: React.FC<HeroSearchProps> = ({ onSearch, filters }) => {
  const [keyword, setKeyword] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("");
  const [city, setCity] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (dateFrom && dateTo && dateFrom > dateTo) return;
    onSearch({ keyword, country: selectedCountry, city, tripType: "all", dateFrom, dateTo });
  };



  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-mint/40 via-white to-white pt-8 pb-14">
      {/* Decorative background shapes */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-brand-aqua/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-0 -ml-20 w-80 h-80 rounded-full bg-brand-gold-light/20 blur-3xl pointer-events-none" />

      <div className="travel-container relative z-10">
        {/* Main Header with Mascot */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center mb-8">
          <div className="lg:col-span-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-brand-teal/20 text-brand-teal text-xs font-semibold shadow-sm mb-4">
              <Sparkles className="w-4 h-4 text-brand-gold" />
              <span>ผู้เชี่ยวชาญการจัดทริปท่องเที่ยวประเทศจีน & กรุ๊ปศึกษาดูงาน</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-navy tracking-tight leading-tight">
              เที่ยวสบาย ไร้กังวล <br className="hidden sm:inline" />
              <span className="text-brand-teal">ประทับใจทุกการเดินทาง</span>
            </h1>
            <p className="mt-3 text-base sm:text-lg text-brand-muted max-w-2xl">
              ค้นหาและจองแพ็คเกจทัวร์คุณภาพ บินตรง พักหรู 4–5 ดาว บริการระดับพรีเมียม
              พร้อมทีมงานคอยดูแลเคียงข้างคุณตลอด 24 ชั่วโมง
            </p>
          </div>

          {/* Mascot Welcome Card */}
          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <div className="relative group">
              <div className="absolute -top-3 -left-4 sm:-left-12 bg-white px-4 py-2 rounded-2xl rounded-br-none shadow-card border border-brand-teal/20 text-xs font-medium text-brand-navy z-20 flex items-center gap-1.5 whitespace-nowrap">
                <span className="text-brand-teal font-bold">สวัสดีครับ!</span>
                <span>ให้เราช่วยดูแลทริปของคุณนะ</span>
              </div>
              <div className="w-36 h-36 sm:w-44 sm:h-44 relative drop-shadow-xl hover:scale-105 transition-transform duration-300">
                <Image
                  src="/brand/mascot-wave.png"
                  alt="PR Global Travel Mascot Welcome"
                  fill
                  sizes="(max-width: 768px) 144px, 176px"
                  className="object-contain"
                  priority
                />
              </div>
            </div>
          </div>
        </div>

        {/* Gother-style Search Omnibar Card */}
        <div className="bg-white rounded-3xl shadow-hover border border-brand-border/80 p-4 sm:p-6 lg:p-7">
          <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 items-center">
            {/* Search Input: Destination or Keyword */}
            <div className="md:col-span-5 bg-gray-50 hover:bg-brand-mint/30 focus-within:bg-white focus-within:ring-2 focus-within:ring-brand-teal rounded-2xl p-3 border border-brand-border/60 transition-all">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-brand-muted mb-0.5">
                ค้นหาจุดหมาย หรือ ชื่อทัวร์
              </label>
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-brand-teal flex-shrink-0" />
                <input
                  type="text"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  placeholder="ชื่อโปรแกรม หรือรหัสทัวร์"
                  className="w-full bg-transparent text-sm sm:text-base font-semibold text-brand-ink placeholder-gray-400 focus:outline-none"
                />
              </div>
            </div>

            {/* Destination quick selector */}
            <div className="md:col-span-4 bg-gray-50 hover:bg-brand-mint/30 focus-within:bg-white focus-within:ring-2 focus-within:ring-brand-teal rounded-2xl p-3 border border-brand-border/60 transition-all">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-brand-muted mb-0.5">
                ประเทศ
              </label>
              <div className="flex items-center gap-2">
                <Compass className="w-5 h-5 text-brand-teal flex-shrink-0" />
                <select
                  value={selectedCountry}
                  onChange={(e) => setSelectedCountry(e.target.value)}
                  className="w-full bg-transparent text-sm sm:text-base font-semibold text-brand-ink focus:outline-none cursor-pointer"
                >
                  <option value="">ทุกประเทศ</option>
                  {filters?.countries.map(country => <option key={country} value={country}>{country}</option>)}
                </select>
              </div>
            </div>

            {/* Search CTA Button */}
            <div className="md:col-span-3">
              <button
                type="submit"
                className="w-full h-full min-h-[52px] sm:min-h-[56px] rounded-2xl bg-brand-teal hover:bg-brand-teal-dark text-white font-bold text-sm sm:text-base shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 group whitespace-nowrap px-4 py-3"
              >
                <Search className="w-5 h-5 text-brand-mint group-hover:scale-110 transition-transform flex-shrink-0" />
                <span>ค้นหาแพ็คเกจทัวร์</span>
              </button>
            </div>
          <div className={`col-span-full grid grid-cols-1 ${filters?.cities.length ? "sm:grid-cols-3" : "sm:grid-cols-2"} gap-3 mt-1 min-w-0`}>
{Boolean(filters?.cities.length) && <label className="text-xs font-semibold">เมือง<select value={city} onChange={e => setCity(e.target.value)} className="block w-full mt-1 p-3 rounded-xl border border-brand-border bg-white"><option value="">ทุกเมือง</option>{filters?.cities.map(value => <option key={value}>{value}</option>)}</select></label>}
<label className="text-xs font-semibold">วันออกเดินทางตั้งแต่<input type="date" value={dateFrom} max={dateTo || undefined} onChange={e => setDateFrom(e.target.value)} className="block w-full mt-1 p-3 rounded-xl border border-brand-border" /></label>
<label className="text-xs font-semibold">วันออกเดินทางถึง<input type="date" value={dateTo} min={dateFrom || undefined} onChange={e => setDateTo(e.target.value)} className="block w-full mt-1 p-3 rounded-xl border border-brand-border" /></label>
</div>
          </form>
        </div>
      </div>
    </section>
  );
};
