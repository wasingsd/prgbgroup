"use client";
import { TRAVEL_CONTACT } from "@/lib/contact";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { TourSummary, TourDetail } from "@/types/tour";
import { eligibleDepartures, roundLabel } from "@/lib/departures";
import { getTourById } from "@/lib/api";
import { BrochureDownloadButton } from "@/components/tour/BrochureDownloadButton";
import {
  X,
  Calendar,
  Plane,
  Star,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Clock,
  MapPin,
  Utensils,
  Hotel,
  Shield,
  Phone,
  Sparkles,
  Check,
} from "lucide-react";

interface TourDetailModalProps {
  tourSummary: TourSummary | null;
  onClose: () => void;
  onBook: (tour: TourSummary) => void;
}

export const TourDetailModal: React.FC<TourDetailModalProps> = ({ tourSummary, onClose, onBook }) => {
  const [detail, setDetail] = useState<TourDetail | null>(null);
  const [error, setError] = useState("");
  const [departureId, setDepartureId] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!tourSummary) return;
    let isMounted = true;
    setLoading(true);
    setDetail(null); setError(""); setDepartureId(eligibleDepartures(tourSummary)[0]?.id || "");

    getTourById(tourSummary.id).then((res) => {
      if (isMounted) {
        setDetail(res);
        if (!res) setError("ไม่พบโปรแกรมทัวร์นี้");
        setDepartureId(res ? eligibleDepartures(res)[0]?.id || "" : "");
        setLoading(false);
      }
    }).catch(e => { if (isMounted) { setError(e.message); setLoading(false); } });

    return () => {
      isMounted = false;
    };
  }, [tourSummary]);

  if (!tourSummary) return null;

  const current = detail || (tourSummary as TourDetail);
  const rounds = eligibleDepartures(current);
  const round = rounds.find(value => value.id === departureId);
  const book = () => onBook({ ...current, selected_departure_id: round?.id });
  const formattedPrice = Number(round?.adult_price ?? current.price_per_person ?? 0).toLocaleString("th-TH");
  const originalPrice = round ? round.original_price : current.original_price_per_person;
  const formattedOriginalPrice = originalPrice
    ? Number(originalPrice).toLocaleString("th-TH")
    : null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 md:p-6 animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh] border border-brand-border">
        {/* Sticky Header with Close button */}
        <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md px-6 py-4 border-b border-brand-border flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold bg-brand-navy text-white px-2.5 py-1 rounded-md whitespace-nowrap">
              {current.tour_code || "PR-TOUR"}
            </span>
            {current.badge_text && (
              <span className="text-xs font-bold bg-brand-gold text-brand-navy px-2.5 py-1 rounded-full flex items-center gap-1 whitespace-nowrap">
                <Star className="w-3 h-3 fill-brand-navy text-brand-navy flex-shrink-0" />
                <span>{current.badge_text}</span>
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto flex-1 p-4 sm:p-6 lg:p-8 space-y-8">
          {/* Hero Banner & Image */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-7">
              <div className="relative h-64 sm:h-80 rounded-2xl overflow-hidden shadow-card">
                <Image
                  src={current.cover_image_url || "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80"}
                  alt={current.title}
                  fill
                  unoptimized={current.cover_image_url?.startsWith("data:")}
                  className="object-cover"
                  priority
                />
                <div className="absolute bottom-3 left-3 bg-brand-navy/90 backdrop-blur-md text-white text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-brand-aqua" />
                  <span>
                    {current.duration_days} วัน {current.duration_nights} คืน
                  </span>
                </div>
              </div>
            </div>

            <div className="md:col-span-5 flex flex-col justify-between h-full space-y-4">
              <div>
                <div className="flex items-center gap-2 text-xs text-brand-teal font-semibold mb-1">
                  <span>{current.country}</span>
                  {current.main_city && <span>• {current.main_city}</span>}
                  <span>• {current.trip_type}</span>
                </div>

                <h2 className="text-xl sm:text-2xl font-extrabold text-brand-navy leading-snug">
                  {current.title}
                </h2>

                {current.highlight_text && (
                  <p className="mt-2 text-xs font-semibold text-brand-teal bg-brand-mint/60 p-2.5 rounded-xl border-l-4 border-brand-teal flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-brand-teal flex-shrink-0" />
                    <span>{current.highlight_text}</span>
                  </p>
                )}

                {current.summary && (
                  <p className="mt-2 text-xs sm:text-sm text-brand-muted leading-relaxed">
                    {current.summary}
                  </p>
                )}
              </div>

              {/* Price card & Primary Actions */}
              <div className="bg-brand-cream/60 rounded-2xl p-4 border border-brand-gold/30">
                <div className="text-xs text-brand-muted font-medium">ราคาเริ่มต้นต่อท่าน</div>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-2xl sm:text-3xl font-black text-brand-teal">
                    {round ? `฿${formattedPrice}` : "สอบถามราคา"}
                  </span>
                  {round && formattedOriginalPrice && (
                    <span className="text-xs text-gray-400 line-through">฿{formattedOriginalPrice}</span>
                  )}
                </div>

                {current.deposit_amount && (
                  <div className="text-xs text-brand-ink/80 mb-4 flex items-center justify-between border-t border-brand-gold/20 pt-2">
                    <span>ยอดมัดจำ:</span>
                    <span className="font-bold text-brand-navy">฿{Number(current.deposit_amount).toLocaleString()}</span>
                  </div>
                )}

                <div className="space-y-2">
                  <button
                    onClick={book}
                    disabled={loading || !!error || ((current.departures?.length ?? 0) > 0 && !round)}
                    className="w-full py-3 rounded-xl bg-brand-teal hover:bg-brand-teal-dark text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    <span>{round ? "สอบถาม / จองรอบเดินทางนี้" : "สอบถามโปรแกรมนี้"}</span>
                  </button>
                  {current.pdf_download_url && (
                    <BrochureDownloadButton
                      url={current.pdf_download_url}
                      title={current.title}
                      label="ดาวน์โหลดเอกสาร PDF โบรชัวร์"
                      className="w-full py-2.5 rounded-xl bg-white hover:bg-brand-mint text-brand-teal-dark font-semibold text-xs border border-brand-teal/40 transition-all flex items-center justify-center gap-1.5"
                      iconClassName="w-3.5 h-3.5 text-brand-gold"
                    />
                  )}
                </div>
              </div>
            </div>
          </div>

          {error && <p role="alert" className="p-4 bg-red-50 text-red-700 rounded-xl">{error}</p>}
          {loading ? <p role="status">กำลังโหลดรอบเดินทาง...</p> : rounds.length > 0 ? <label className="block text-sm font-bold text-brand-navy">เลือกรอบเดินทาง<select value={departureId} onChange={e => setDepartureId(e.target.value)} className="block w-full mt-2 p-3 rounded-xl border border-brand-border">{rounds.map(value => <option key={value.id} value={value.id}>{roundLabel(value)}</option>)}</select>{round?.remark && <span className="block text-xs mt-2">{round.remark}</span>}{round?.capacity != null && <span className="block text-xs mt-2 text-brand-muted">จำนวนที่รับตามแผน {round.capacity} ท่าน · สอบถามที่ว่างกับเจ้าหน้าที่</span>}</label> : <p className="text-sm text-brand-muted">ยังไม่มีรอบที่เปิดรับ สอบถามวันเดินทางและราคาได้</p>}

          {/* Flights & Accommodation info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-brand-mint/30 border border-brand-teal/20">
              <h4 className="text-xs font-bold uppercase tracking-wider text-brand-teal-dark flex items-center gap-1.5 mb-2">
                <Plane className="w-4 h-4 text-brand-teal" />
                <span>ข้อมูลเที่ยวบิน (Flights)</span>
              </h4>
              <p className="text-xs text-brand-ink font-semibold">{current.airline || "สายการบินชั้นนำ"}</p>
              {current.flight_route && <p className="text-xs text-brand-muted">เส้นทาง: {current.flight_route}</p>}
              {current.outbound_flight && <p className="text-xs text-brand-muted">เที่ยวบินขาไป: {current.outbound_flight}</p>}
              {current.return_flight && <p className="text-xs text-brand-muted">เที่ยวบินขากลับ: {current.return_flight}</p>}
            </div>

            <div className="p-4 rounded-2xl bg-brand-cream/60 border border-brand-gold/30">
              <h4 className="text-xs font-bold uppercase tracking-wider text-brand-navy flex items-center gap-1.5 mb-2">
                <Hotel className="w-4 h-4 text-brand-gold" />
                <span>มาตรฐานที่พัก (Hotels)</span>
              </h4>
              <p className="text-xs text-brand-ink font-semibold flex items-center gap-1">
                <span>ระดับ: {current.hotel_level || "4 ดาว มาตรฐานสากล"}</span>
                <Star className="w-3.5 h-3.5 fill-brand-star text-brand-star" />
              </p>
              <p className="text-xs text-brand-muted mt-1">พักโรงแรมใจกลางเมือง เดินทางสะดวก สะอาด ปลอดภัย</p>
            </div>
          </div>

          {/* Daily Itinerary Timeline */}
          {current.itinerary && current.itinerary.length > 0 && (
            <div>
              <h3 className="text-lg font-bold text-brand-navy mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-brand-teal" />
                <span>แผนการเดินทางรายวัน (Itinerary)</span>
              </h3>

              <div className="space-y-4 relative before:absolute before:inset-0 before:left-4 before:w-0.5 before:bg-brand-mint">
                {current.itinerary.map((day) => (
                  <div key={day.day_number} className="relative pl-10">
                    {/* Number marker */}
                    <div className="absolute left-1.5 top-0 w-6 h-6 rounded-full bg-brand-teal text-white text-xs font-bold flex items-center justify-center shadow-sm">
                      {day.day_number}
                    </div>

                    <div className="bg-white p-4 rounded-2xl border border-brand-border/80 shadow-sm">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <h4 className="text-sm font-bold text-brand-navy">
                          วันที่ {day.day_number}: {day.day_title}
                        </h4>
                        {day.city && (
                          <span className="text-[11px] font-semibold bg-gray-100 text-brand-muted px-2 py-0.5 rounded flex items-center gap-1 whitespace-nowrap">
                            <MapPin className="w-3 h-3 text-brand-teal flex-shrink-0" />
                            <span>{day.city}</span>
                          </span>
                        )}
                      </div>

                      {/* Meals pill badges */}
                      {day.meals && (
                        <div className="flex flex-wrap items-center gap-2 text-[11px] text-brand-muted mb-3 bg-gray-50 px-2.5 py-1.5 rounded-lg">
                          <span className="flex items-center gap-1 text-brand-navy font-medium">
                            <Utensils className="w-3.5 h-3.5 text-brand-gold flex-shrink-0" />
                            มื้ออาหาร:
                          </span>
                          <span className={`inline-flex items-center gap-0.5 ${day.meals.breakfast ? "font-semibold text-brand-teal" : "text-gray-400"}`}>
                            {day.meals.breakfast ? <Check className="w-3 h-3 text-brand-teal" /> : <X className="w-3 h-3 text-gray-400" />}
                            เช้า
                          </span>
                          <span className="text-gray-300">•</span>
                          <span className={`inline-flex items-center gap-0.5 ${day.meals.lunch ? "font-semibold text-brand-teal" : "text-gray-400"}`}>
                            {day.meals.lunch ? <Check className="w-3 h-3 text-brand-teal" /> : <X className="w-3 h-3 text-gray-400" />}
                            กลางวัน
                          </span>
                          <span className="text-gray-300">•</span>
                          <span className={`inline-flex items-center gap-0.5 ${day.meals.dinner ? "font-semibold text-brand-teal" : "text-gray-400"}`}>
                            {day.meals.dinner ? <Check className="w-3 h-3 text-brand-teal" /> : <X className="w-3 h-3 text-gray-400" />}
                            เย็น
                          </span>
                        </div>
                      )}

                      {/* Activities */}
                      {day.activities && day.activities.length > 0 && (
                        <ul className="space-y-1.5 text-xs text-brand-ink/90">
                          {day.activities.map((act, aIdx) => (
                            <li key={aIdx} className="flex items-start gap-2">
                              {act.time && (
                                <span className="font-mono text-[11px] text-brand-teal font-semibold flex-shrink-0 mt-0.5">
                                  {act.time}
                                </span>
                              )}
                              <span>
                                <strong className="font-semibold text-brand-navy">{act.title}: </strong>
                                {act.description}
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Inclusions & Exclusions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {current.inclusions && (
              <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-200">
                <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5 mb-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>รายการที่รวมในแพ็คเกจ</span>
                </h4>
                <ul className="space-y-1.5 text-xs text-emerald-950">
                  {current.inclusions.map((inc, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {current.exclusions && (
              <div className="p-4 rounded-2xl bg-red-50/50 border border-red-200">
                <h4 className="text-xs font-bold uppercase tracking-wider text-red-800 flex items-center gap-1.5 mb-2.5">
                  <XCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
                  <span>รายการที่ไม่รวมในแพ็คเกจ</span>
                </h4>
                <ul className="space-y-1.5 text-xs text-red-950">
                  {current.exclusions.map((exc, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <X className="w-3.5 h-3.5 text-red-500 flex-shrink-0 mt-0.5" />
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Terms & Crucial Warnings */}
          <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200 text-xs text-amber-950 space-y-2">
            <div className="flex items-center gap-2 font-bold text-amber-900">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              <span>ข้อควรระวังสำคัญ & นโยบายการเดินทาง</span>
            </div>
            {current.terms_crucial_warnings && <p>• {current.terms_crucial_warnings}</p>}
            {current.terms_cancellation && <p>• นโยบายการยกเลิก: {current.terms_cancellation}</p>}
            {current.insurance_info && <p>• ความคุ้มครอง: {current.insurance_info}</p>}
          </div>
        </div>

        {/* Modal Bottom Fixed Bar */}
        <div className="sticky bottom-0 bg-white/95 backdrop-blur-md px-6 py-3 border-t border-brand-border flex items-center justify-between gap-4">
          <div>
            <div className="text-[11px] text-brand-muted font-medium">ราคาเริ่มต้น</div>
            <div className="text-xl sm:text-2xl font-black text-brand-teal">฿{formattedPrice}</div>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={TRAVEL_CONTACT.phoneHref}
              className="hidden sm:inline-flex items-center gap-1 px-4 py-2.5 rounded-xl border border-brand-border text-brand-navy hover:bg-gray-50 text-xs font-semibold"
            >
              <Phone className="w-3.5 h-3.5 text-brand-teal" />
              <span>สอบถามด่วน</span>
            </a>
            <button
              onClick={() => onBook(tourSummary)}
              className="px-6 py-2.5 rounded-xl bg-brand-teal hover:bg-brand-teal-dark text-white font-bold text-sm shadow-md transition-all"
            >
              จองทัวร์นี้ทันที
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
