"use client";

import React from "react";
import {
  Briefcase,
  Car,
  Compass,
  Sparkles,
  UserCheck,
  Users,
} from "lucide-react";

const TRAVEL_CATEGORIES = [
  { id: "ทัวร์สายมู", label: "ทัวร์สายมู", icon: Sparkles },
  { id: "ทัวร์ธุรกิจ", label: "ทัวร์ธุรกิจ", icon: Briefcase },
  { id: "จองรถพร้อมคนขับ", label: "จองรถพร้อมคนขับ", icon: Car },
  { id: "จอยกรุ๊ป (Join Group)", label: "จอยกรุ๊ป (Join Group)", icon: Users },
  {
    id: "Private Tour (2 คนขึ้นไป)",
    label: "Private Tour (2 คนขึ้นไป)",
    icon: UserCheck,
  },
];

interface CategoryTabsProps {
  activeTab: string;
  onSelectTab: (tabId: string) => void;
  tourCount: number;
  categories?: string[];
}

export const CategoryTabs: React.FC<CategoryTabsProps> = ({
  activeTab,
  onSelectTab,
  tourCount,
}) => {
  const tabs = [{ id: "", label: "ทั้งหมด", icon: Compass }, ...TRAVEL_CATEGORIES];

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
      {/* Category Pills Scroller */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 scroll-smooth">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onSelectTab(tab.id)}
              className={`whitespace-nowrap flex-shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center gap-1.5 ${
                isActive
                  ? "bg-brand-navy text-white shadow-md ring-1 ring-brand-navy"
                  : "bg-white text-brand-ink border border-brand-border hover:border-brand-teal hover:text-brand-teal hover:bg-brand-mint/20"
              }`}
            >
              <Icon className={`w-3.5 h-3.5 flex-shrink-0 ${isActive ? "text-brand-aqua" : "text-brand-teal"}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tour Counter */}
      <div className="text-xs sm:text-sm text-brand-muted font-medium flex items-center gap-1.5 flex-shrink-0 whitespace-nowrap self-start sm:self-center">
        <span>พบแพ็คเกจทัวร์</span>
        <span className="font-bold text-brand-teal text-base">{tourCount}</span>
        <span>รายการ</span>
      </div>
    </div>
  );
};
