"use client";

import { useEffect, useRef, useState } from "react";
import { Download, LoaderCircle } from "lucide-react";
import { fetchBrochurePdf } from "@/lib/brochure-download";

export function BrochureDownloadButton({ url, title, label = "ดาวน์โหลดโบรชัวร์ (PDF)", className = "", iconClassName = "w-3.5 h-3.5" }: {
  url: string;
  title: string;
  label?: string;
  className?: string;
  iconClassName?: string;
}) {
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const activeRequest = useRef<AbortController | null>(null);
  useEffect(() => () => activeRequest.current?.abort(), []);

  const download = async () => {
    if (activeRequest.current) return;
    const controller = new AbortController();
    activeRequest.current = controller;
    const timeout = setTimeout(() => controller.abort(), 60_000);
    setDownloading(true);
    setError(null);
    try {
      const blob = await fetchBrochurePdf(url, controller.signal);
      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = objectUrl;
      link.download = `${title.replace(/[<>:"/\\|?*\u0000-\u001f]/g, "").slice(0, 120).trim() || "tour-brochure"}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(objectUrl), 60_000);
    } catch {
      setError("ดาวน์โหลด PDF ไม่สำเร็จ กรุณากดเพื่อลองอีกครั้ง");
    } finally {
      clearTimeout(timeout);
      activeRequest.current = null;
      setDownloading(false);
    }
  };

  return (
    <div>
      <button type="button" disabled={downloading} aria-busy={downloading}
        onClick={(event) => { event.stopPropagation(); void download(); }}
        className={`${className} disabled:opacity-60 disabled:cursor-wait focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-teal`}>
        {downloading ? <LoaderCircle aria-hidden="true" className={`${iconClassName} animate-spin motion-reduce:animate-none`} />
          : <Download aria-hidden="true" className={iconClassName} />}
        <span>{downloading ? "กำลังสร้าง PDF..." : label}</span>
      </button>
      {error && <p role="alert" className="mt-1 text-xs text-red-700">{error}</p>}
    </div>
  );
}
