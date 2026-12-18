"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { TourSummary, BookingPayload } from "@/types/tour";
import { eligibleDepartures, selectedDeparture, roundLabel } from "@/lib/departures";
import { submitBooking } from "@/lib/api";
import { X, Send, CheckCircle2, ShieldCheck, Phone, Mail, User, MessageSquare } from "lucide-react";

interface BookingModalProps {
  tour: TourSummary | null;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({ tour, onClose }) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [lineId, setLineId] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [travelersCount, setTravelersCount] = useState(2);
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [resultMessage, setResultMessage] = useState("");

  const [departureId, setDepartureId] = useState("");
  useEffect(() => {
    setDepartureId(tour?.selected_departure_id || (tour ? eligibleDepartures(tour)[0]?.id : "") || "");
    setTravelDate(""); setSubmitted(false); setResultMessage("");
  }, [tour]);
  if (!tour) return null;
  const rounds = eligibleDepartures(tour);
  const round = selectedDeparture(tour, departureId);
  const unavailable = (tour.departures?.length ?? 0) > 0 && !round;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (unavailable) return;
    if (!name || (!phone && !email)) {
      alert("กรุณากรอกชื่อและเบอร์โทรศัพท์หรืออีเมลเพื่อติดต่อกลับ");
      return;
    }

    setSubmitting(true);
    const payload: BookingPayload = {
      customer: {
        name,
        phone,
        email: email || undefined,
        line_id: lineId || undefined,
      },
      tour_request: {
        source_tour_plan_id: tour.id,
        source_departure_id: round?.id ?? null,
        destination: `${tour.country || ""} - ${tour.title}`,
        traveler_count: travelersCount,
        budget_per_person: round?.adult_price ?? tour.price_per_person ?? 0,
        start_date: round?.start_date || travelDate || undefined,
        end_date: round?.end_date,
        note: `รหัสทัวร์: ${tour.tour_code || "-"} | บันทึกเพิ่มเติม: ${note}`,
      },
    };

    const res = await submitBooking(payload);
    setSubmitting(false);
    setSubmitted(res.success);
    setResultMessage(res.message);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
      <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-brand-border animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="bg-brand-navy text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-brand-aqua" />
            <h3 className="text-base font-bold">ส่งคำขอจอง / ปรึกษาโปรแกรมทัวร์</h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {submitted ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-28 h-28 relative mx-auto">
                <Image
                  src="/brand/mascot-ready-to-travel.png"
                  alt="Ready to travel"
                  fill
                  sizes="112px"
                  className="object-contain"
                />
              </div>
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold text-brand-navy">ส่งข้อมูลเรียบร้อยแล้ว!</h4>
              <p className="text-sm text-brand-muted max-w-md mx-auto leading-relaxed">{resultMessage}</p>
              <div className="pt-4">
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-full bg-brand-teal text-white font-bold text-sm shadow hover:bg-brand-teal-dark transition-all"
                >
                  เรียบร้อย
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Tour target recap card */}
              <div className="p-3.5 rounded-2xl bg-brand-mint/40 border border-brand-teal/20 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-[11px] font-bold text-brand-teal">{tour.tour_code || "PR-TOUR"}</div>
                  <div className="text-xs sm:text-sm font-bold text-brand-navy truncate">{tour.title}</div>
                  <div className="text-xs text-brand-muted">
                    {round ? `฿${round.adult_price.toLocaleString()} / ท่าน` : "สอบถามราคาและวันเดินทาง"}
                  </div>
                </div>
                <div className="w-14 h-14 relative flex-shrink-0 rounded-lg overflow-hidden">
                  <Image
                    src="/brand/mascot-ready-to-travel.png"
                    alt="Mascot ready"
                    fill
                    sizes="56px"
                    className="object-contain"
                  />
                </div>
              </div>

              {rounds.length > 0 ? <label className="block text-xs font-semibold">เลือกรอบเดินทาง<select required value={departureId} onChange={e => setDepartureId(e.target.value)} className="block w-full mt-1 px-3 py-2 border border-brand-border rounded-xl">{rounds.map(value => <option key={value.id} value={value.id}>{roundLabel(value)}</option>)}</select>{round?.capacity != null && <span className="block mt-1 text-brand-muted">จำนวนที่รับตามแผน {round.capacity} ท่าน · เจ้าหน้าที่จะยืนยันที่ว่าง</span>}</label> : <p className="text-sm text-brand-muted">{unavailable ? "รอบเดินทางทั้งหมดปิดรับแล้ว กรุณาติดต่อเจ้าหน้าที่" : "ยังไม่มีรอบเดินทาง สอบถามวันเดินทางและราคาได้"}</p>}
              {resultMessage && <p role="alert" className="text-sm text-red-700">{resultMessage}</p>}
              {/* Form fields */}
              <div>
                <label className="block text-xs font-semibold text-brand-ink mb-1">
                  ชื่อ-นามสกุล ผู้ติดต่อ <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-brand-muted absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="เช่น คุณสมชาย ใจดี"
                    className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border border-brand-border focus:border-brand-teal focus:ring-1 focus:ring-brand-teal outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-brand-ink mb-1">
                    เบอร์โทรศัพท์ <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-brand-muted absolute left-3 top-3" />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="081-234-5678"
                      className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border border-brand-border focus:border-brand-teal focus:ring-1 focus:ring-brand-teal outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-brand-ink mb-1">LINE ID</label>
                  <div className="relative">
                    <MessageSquare className="w-4 h-4 text-brand-muted absolute left-3 top-3" />
                    <input
                      type="text"
                      value={lineId}
                      onChange={(e) => setLineId(e.target.value)}
                      placeholder="ไอดีไลน์เพื่อรับแผนทัวร์"
                      className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border border-brand-border focus:border-brand-teal focus:ring-1 focus:ring-brand-teal outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-brand-ink mb-1">จำนวนผู้เดินทาง (ท่าน)</label>
                  <input
                    type="number"
                    min={1}
                    max={100}
                    value={travelersCount}
                    onChange={(e) => setTravelersCount(parseInt(e.target.value) || 1)}
                    className="w-full px-3 py-2 text-sm rounded-xl border border-brand-border focus:border-brand-teal focus:ring-1 focus:ring-brand-teal outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-brand-ink mb-1">ช่วงวันที่สะดวกเดินทาง</label>
                  <input
                    type="date"
                    disabled={!!round}
                    value={round?.start_date || travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-xl border border-brand-border focus:border-brand-teal focus:ring-1 focus:ring-brand-teal outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-brand-ink mb-1">ความต้องการเพิ่มเติม</label>
                <textarea
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="เช่น ต้องการเตียงเดี่ยว, สมาชิกสูงวัย, หรือขอใบเสนอราคาในนามบริษัท"
                  className="w-full px-3 py-2 text-sm rounded-xl border border-brand-border focus:border-brand-teal focus:ring-1 focus:ring-brand-teal outline-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitting || unavailable}
                  className="w-full py-3 rounded-xl bg-brand-teal hover:bg-brand-teal-dark text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? "กำลังส่งข้อมูล..." : "ยืนยันส่งข้อมูลจองทัวร์"}</span>
                </button>
                <div className="text-[11px] text-center text-brand-muted mt-2 flex items-center justify-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-brand-teal flex-shrink-0" />
                  <span>ข้อมูลของคุณปลอดภัย เจ้าหน้าที่ PR Global Travel Group จะติดต่อกลับโดยเร็วที่สุด</span>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
