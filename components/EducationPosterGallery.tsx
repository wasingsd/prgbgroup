"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  Calendar,
  Check,
  Expand,
  MessageCircle,
  Users,
  X,
} from "lucide-react";
import {
  educationPosters,
  type EducationPoster,
} from "@/app/data/education";
import { EDU_LINE_URL } from "@/app/utils/site";

type Props = {
  compact?: boolean;
};

export default function EducationPosterGallery({ compact = false }: Props) {
  const [selected, setSelected] = useState<EducationPoster | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  return (
    <>
      <div
        className={`edu-poster-grid ${compact ? "edu-poster-grid-compact" : ""}`}
      >
        {educationPosters.map((poster) => (
          <article key={poster.id} className="edu-poster-card">
            <button
              type="button"
              className="edu-poster-media"
              onClick={() => setSelected(poster)}
              aria-label={`ขยายดูโปสเตอร์ ${poster.title}`}
            >
              <Image
                src={poster.image}
                alt={`โปสเตอร์ ${poster.title} ${poster.duration} ${poster.price}`}
                width={poster.image.width}
                height={poster.image.height}
                sizes="(max-width: 760px) 92vw, 32vw"
              />
              <span className="edu-poster-zoom-hint">
                <Expand size={15} />
                คลิกดูโปสเตอร์เต็ม
              </span>
            </button>
            <div className="edu-poster-body">
              <div className="edu-poster-tags">
                <span className="edu-duration-pill">{poster.duration}</span>
                <span className="edu-price-pill">{poster.price}</span>
              </div>
              <h3>{poster.title}</h3>
              <p className="edu-poster-date">
                <Calendar size={15} />
                <span>{poster.dates}</span>
              </p>
              {!compact && (
                <>
                  <p className="edu-poster-note">{poster.priceNote}</p>
                  <p className="edu-poster-eligibility">
                    <Users size={15} />
                    <span>{poster.eligibility}</span>
                  </p>
                  <ul className="edu-poster-highlights">
                    {poster.highlights.map((item) => (
                      <li key={item}>
                        <Check size={15} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={EDU_LINE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button button-edu button-small edu-poster-cta"
                  >
                    <MessageCircle size={16} />
                    สอบถาม / สมัครโปรแกรมนี้
                  </a>
                </>
              )}
            </div>
          </article>
        ))}
      </div>

      {selected && (
        <div
          className="edu-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`โปสเตอร์ ${selected.title}`}
          onClick={() => setSelected(null)}
        >
          <div
            className="edu-lightbox-content"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="edu-lightbox-close"
              onClick={() => setSelected(null)}
              aria-label="ปิดหน้าต่างโปสเตอร์"
            >
              <X size={22} />
            </button>
            <div className="edu-lightbox-image">
              <Image
                src={selected.image}
                alt={`โปสเตอร์ ${selected.title}`}
                width={selected.image.width}
                height={selected.image.height}
                sizes="95vw"
              />
            </div>
            <div className="edu-lightbox-bar">
              <div>
                <strong>{selected.title}</strong>
                <span>
                  {selected.duration} · {selected.price}
                </span>
              </div>
              <a
                href={EDU_LINE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="button button-edu button-small"
              >
                <MessageCircle size={16} />
                สอบถามผ่าน LINE
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
