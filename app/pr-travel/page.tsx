"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { HeroSearch } from "@/components/home/HeroSearch";
import { CategoryTabs } from "@/components/home/CategoryTabs";
import { TourCard } from "@/components/home/TourCard";
import { StudyTourBanner } from "@/components/home/StudyTourBanner";
import { ValueProps } from "@/components/home/ValueProps";
import { DestinationGrid } from "@/components/home/DestinationGrid";
import { TourDetailModal } from "@/components/tour/TourDetailModal";
import { BookingModal } from "@/components/tour/BookingModal";
import { TourSummary, TourFilters, CatalogQuery } from "@/types/tour";
import { getTours, getTourFilters } from "@/lib/api";
import { Sparkles, RefreshCw } from "lucide-react";

export default function PrTravelPage() {
  const [tours, setTours] = useState<TourSummary[]>([]);
  const [filters, setFilters] = useState<TourFilters>();
  const [filterError, setFilterError] = useState("");
  const [error, setError] = useState("");
  useEffect(() => {
    getTourFilters()
      .then(setFilters)
      .catch((e) => setFilterError(e.message));
  }, []);
  const [loading, setLoading] = useState(true);
  const [searchReset, setSearchReset] = useState(0);
  const [activeCategory, setActiveCategory] = useState<string>("");
  const [selectedTour, setSelectedTour] = useState<TourSummary | null>(null);
  const [bookingTour, setBookingTour] = useState<TourSummary | null>(null);
  const [searchParams, setSearchParams] = useState<CatalogQuery>({
    keyword: "",
    country: "",
    tripType: "all",
    city: "",
    dateFrom: "",
    dateTo: "",
  });

  // Load tours on mount and when filter changes
  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setError("");

    getTours({
      category:
        activeCategory === "featured" ? undefined : activeCategory || undefined,
      featured: activeCategory === "featured" ? true : undefined,
      country: searchParams.country || undefined,
      search: searchParams.keyword || undefined,
      city: searchParams.city || undefined,
      trip_type: (
        {
          group: "Group Tour",
          private: "Private Tour",
          study: "Study Tour",
        } as Record<string, string>
      )[searchParams.tripType],
      date_from: searchParams.dateFrom || undefined,
      date_to: searchParams.dateTo || undefined,
    })
      .then((data) => {
        if (isMounted) {
          setTours(data);
          setLoading(false);
        }
      })
      .catch((e) => {
        if (isMounted) {
          setError(e.message);
          setTours([]);
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [activeCategory, searchParams]);

  // Handle search submission from Hero Omnibar
  const handleHeroSearch = (query: CatalogQuery) => {
    setSearchParams(query);
  };
  const clearFilters = () => {
    setActiveCategory("");
    setSearchParams({
      keyword: "",
      country: "",
      city: "",
      tripType: "all",
      dateFrom: "",
      dateTo: "",
    });
    setSearchReset((value) => value + 1);
  };
  const displayedTours = tours;
  const handleStudyInquire = () => {
    window.location.href = "/contact";
  };

  return (
    <div className="bg-white">
      {/* Hero Section with Gother-style Omnibar + Mascot Wave */}
      <HeroSearch
        key={searchReset}
        onSearch={handleHeroSearch}
        filters={filters}
      />

      {/* Main Content Area */}
      <div className="travel-container py-8">
        {/* Mascot Tour Guide section header */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-gradient-to-r from-brand-mint/60 via-brand-cream/50 to-white border border-brand-teal/20">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 relative flex-shrink-0">
              <Image
                src="/brand/mascot-tour-guide.png"
                alt="Tour Guide Mascot"
                fill
                sizes="(max-width: 640px) 64px, 80px"
                className="object-contain"
              />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-teal uppercase tracking-wide">
                <Sparkles className="w-3.5 h-3.5 text-brand-gold flex-shrink-0" />
                <span>โปรแกรมท่องเที่ยวแนะนำประจำฤดูกาล</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-brand-navy">
                แพ็คเกจทัวร์คุณภาพ คัดสรรพิเศษโดย PR Global
              </h2>
              <p className="text-xs sm:text-sm text-brand-muted">
                บินตรงกับสายการบินชั้นนำ พร้อมโปรแกรมท่องเที่ยวจัดเต็ม
                ไม่มีค่าใช้จ่ายแอบแฝง
              </p>
            </div>
          </div>

          <button
            onClick={clearFilters}
            className="self-start sm:self-center px-4 py-2 rounded-full text-xs font-semibold bg-white border border-brand-border text-brand-teal hover:bg-brand-mint transition-colors flex items-center gap-1.5 whitespace-nowrap flex-shrink-0"
          >
            <RefreshCw className="w-3.5 h-3.5 flex-shrink-0" />
            <span>ล้างตัวกรอง</span>
          </button>
        </div>

        {filterError && (
          <p role="alert" className="mb-4 text-sm text-red-700">
            {filterError}
          </p>
        )}

        {/* Category Tabs Filter */}
        <CategoryTabs
          categories={filters?.categories}
          activeTab={activeCategory}
          onSelectTab={(tabId) => setActiveCategory(tabId)}
          tourCount={displayedTours.length}
        />

        {/* Tour Cards Grid */}
        {error ? (
          <p role="alert" className="p-6 text-red-700 bg-red-50 rounded-xl">
            {error} กรุณาลองอีกครั้ง
          </p>
        ) : loading ? (
          <div className="tour-grid py-12">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="h-96 rounded-2xl bg-gray-100 animate-pulse"
              />
            ))}
          </div>
        ) : displayedTours.length > 0 ? (
          <div className="tour-grid">
            {displayedTours.map((tour) => (
              <TourCard
                key={tour.id}
                tour={tour}
                onSelect={(t) => setSelectedTour(t)}
                onBook={(t) => setBookingTour(t)}
              />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="py-16 text-center max-w-md mx-auto">
            <div className="w-32 h-32 relative mx-auto mb-4">
              <Image
                src="/brand/mascot-ready-to-travel.png"
                alt="Not found"
                fill
                sizes="128px"
                className="object-contain"
              />
            </div>
            <h3 className="text-lg font-bold text-brand-navy">
              ไม่พบแพ็คเกจทัวร์ตามเงื่อนไขที่ค้นหา
            </h3>
            <p className="text-xs sm:text-sm text-brand-muted mt-1.5 mb-5">
              ลองเปลี่ยนคำค้นหา
              หรือกดดูโปรแกรมทั้งหมดเพื่อสำรวจเส้นทางท่องเที่ยวอื่นๆ
            </p>
            <button
              onClick={clearFilters}
              className="px-5 py-2.5 rounded-full bg-brand-teal text-white font-bold text-xs shadow hover:bg-brand-teal-dark transition-all"
            >
              ดูแพ็คเกจทัวร์ทั้งหมด
            </button>
          </div>
        )}

        {/* Study Tour Highlight Banner */}
        <StudyTourBanner onInquire={handleStudyInquire} />

        {/* Destination Explore Grid */}
        <DestinationGrid
          countries={filters?.countries}
          onSelectCountry={(country) => {
            setSearchParams((prev) => ({ ...prev, country }));
            window.scrollTo({ top: 500, behavior: "smooth" });
          }}
        />

        {/* Value Propositions */}
        <ValueProps />
      </div>

      {/* Tour Detail Modal */}
      <TourDetailModal
        tourSummary={selectedTour}
        onClose={() => setSelectedTour(null)}
        onBook={(tour) => {
          setSelectedTour(null);
          setBookingTour(tour);
        }}
      />

      {/* Booking Form Modal */}
      <BookingModal tour={bookingTour} onClose={() => setBookingTour(null)} />
    </div>
  );
}
