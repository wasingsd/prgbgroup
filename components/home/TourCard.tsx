"use client";

import React from "react";
import Image from "next/image";
import { eligibleDepartures } from "@/lib/departures";
import { TourSummary } from "@/types/tour";
import { BrochureDownloadButton } from "@/components/tour/BrochureDownloadButton";
import { Calendar, Plane, Star, ChevronRight, Sparkles } from "lucide-react";

interface TourCardProps {
  tour: TourSummary;
  onSelect: (tour: TourSummary) => void;
  onBook: (tour: TourSummary) => void;
}

export const TourCard: React.FC<TourCardProps> = ({
  tour,
  onSelect,
  onBook,
}) => {
  const hasRounds = eligibleDepartures(tour).length > 0;
  const formattedPrice = Number(tour.price_per_person || 0).toLocaleString(
    "th-TH",
  );
  const formattedOriginalPrice = tour.original_price_per_person
    ? Number(tour.original_price_per_person).toLocaleString("th-TH")
    : null;

  return (
    <article className="tour-card group bg-white rounded-2xl border border-brand-border/80 shadow-card hover:shadow-hover hover:border-brand-teal/50 transition-all duration-300 overflow-hidden">
      <button
        type="button"
        className="tour-cover relative block w-full bg-brand-mint/30 overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-brand-teal"
        onClick={() => onSelect(tour)}
        aria-label={`ดูรายละเอียด ${tour.title}`}
      >
        {tour.cover_image_url ? (
          <Image
            src={tour.cover_image_url}
            alt={tour.title}
            fill
            unoptimized={tour.cover_image_url.startsWith("data:")}
            sizes="(max-width: 639px) calc(100vw - 32px), (max-width: 1279px) 42vw, (max-width: 1535px) 21vw, 305px"
            className="object-contain"
          />
        ) : (
          <span className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-brand-muted">
            <Plane className="w-10 h-10 text-brand-teal" />
            <span className="text-sm">ยังไม่มีภาพปกโปรแกรม</span>
          </span>
        )}
      </button>

      <div className="tour-card-content p-4 sm:p-5 flex flex-col justify-between min-w-0">
        <div>
          {/* Keep metadata outside the poster so none of its copy is obscured. */}
          {(tour.badge_text || tour.is_featured) && (
            <div className="flex flex-wrap gap-1.5 mb-3">
              {tour.badge_text && (
                <span className="px-2.5 py-1 rounded-full bg-brand-gold text-brand-navy font-bold text-xs flex items-center gap-1">
                  <Star className="w-3 h-3 fill-brand-navy" />
                  {tour.badge_text}
                </span>
              )}
              {tour.is_featured && (
                <span className="px-2.5 py-1 rounded-full bg-brand-teal text-white font-bold text-xs flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-brand-mint" />
                  แนะนำ
                </span>
              )}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-brand-muted mb-3">
            <span className="flex items-center gap-1.5 font-medium text-brand-teal-dark">
              <Calendar className="w-4 h-4 text-brand-teal" />
              {tour.duration_days} วัน {tour.duration_nights} คืน
            </span>
            {tour.tour_code && (
              <span className="break-all">{tour.tour_code}</span>
            )}
          </div>

          <h3 className="mb-3">
            <button
              type="button"
              onClick={() => onSelect(tour)}
              className="text-left text-base sm:text-lg font-bold text-brand-navy hover:text-brand-teal transition-colors line-clamp-3 leading-snug focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-teal"
            >
              {tour.title}
            </button>
          </h3>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-brand-muted mb-3">
            <span className="flex items-center gap-1.5 min-w-0 font-medium text-brand-ink">
              <Plane className="w-4 h-4 text-brand-teal flex-shrink-0" />
              <span className="break-words">
                {tour.airline || "สายการบินชั้นนำ"}
              </span>
            </span>
            {tour.hotel_level && (
              <span className="flex items-center gap-1 bg-brand-mint text-brand-teal-dark font-semibold px-2 py-0.5 rounded">
                <Star className="w-3 h-3 fill-brand-star text-brand-star flex-shrink-0" />
                {tour.hotel_level}
              </span>
            )}
          </div>

          {tour.highlight_text ? (
            <p className="text-sm text-brand-teal font-medium mb-3 bg-brand-mint/40 px-2.5 py-2 rounded flex items-start gap-1.5">
              <Sparkles className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span className="line-clamp-2">{tour.highlight_text}</span>
            </p>
          ) : tour.summary ? (
            <p className="text-sm text-brand-muted line-clamp-2 mb-3 leading-relaxed">
              {tour.summary}
            </p>
          ) : null}
          {tour.tags && tour.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-4">
              {tour.tags.slice(0, 3).map((tag, index) => (
                <span
                  key={index}
                  className="text-xs font-medium bg-gray-100 text-brand-muted px-2 py-1 rounded-md break-words"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="pt-3 mt-2 border-t border-brand-border/60">
          <div className="flex flex-wrap items-end justify-between gap-2 mb-3">
            <div>
              <div className="text-xs text-brand-muted font-medium">
                ราคาเริ่มต้นต่อท่าน
              </div>
              <div className="flex flex-wrap items-baseline gap-1.5">
                <span className="text-2xl font-black text-brand-teal tracking-tight">
                  {hasRounds ? `฿${formattedPrice}` : "สอบถามราคา"}
                </span>
                {hasRounds && formattedOriginalPrice && (
                  <span className="text-sm text-brand-muted line-through">
                    ฿{formattedOriginalPrice}
                  </span>
                )}
              </div>
            </div>
            {tour.discount_amount && tour.discount_amount > 0 && (
              <span className="text-xs font-bold text-brand-campaign-red bg-red-50 border border-red-200 px-2 py-1 rounded-full">
                ลด ฿{Number(tour.discount_amount).toLocaleString()}
              </span>
            )}
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onSelect(tour)}
              className="w-full min-h-11 py-2 px-2 rounded-xl bg-brand-mint text-brand-teal-dark hover:bg-brand-teal hover:text-white font-semibold text-sm transition-colors flex items-center justify-center gap-1"
            >
              <span>รายละเอียด</span>
              <ChevronRight className="w-3.5 h-3.5 flex-shrink-0" />
            </button>
            <button
              type="button"
              onClick={() => onBook(tour)}
              className="w-full min-h-11 py-2 px-2 rounded-xl bg-brand-teal text-white hover:bg-brand-teal-dark font-semibold text-sm transition-colors"
            >
              จองทัวร์นี้
            </button>
          </div>
          {tour.pdf_download_url && (
            <div className="mt-3 text-center">
              <BrochureDownloadButton
                url={tour.pdf_download_url}
                title={tour.title}
                className="inline-flex items-center gap-1 text-xs font-medium text-brand-muted hover:text-brand-teal transition-colors"
                iconClassName="w-3.5 h-3.5 text-brand-gold"
              />
            </div>
          )}
        </div>
      </div>
    </article>
  );
};
