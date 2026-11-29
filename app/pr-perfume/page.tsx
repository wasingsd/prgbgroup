import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Clock,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";
import MascotPerfume from "@/app/assets/images/mascot-business.png";
import { LINE_URL, PHONE } from "@/app/utils/site";

export default function PrPerfumePage() {
  return (
    <section className="coming-soon-page">
      <div className="site-container coming-soon-card">
        <div className="coming-soon-art">
          <Image
            src={MascotPerfume}
            alt="มาสคอต PR Perfume เตรียมพบกับธุรกิจน้ำหอมเร็ว ๆ นี้"
            width={280}
            height={280}
            priority
            sizes="(max-width: 760px) 220px, 280px"
          />
        </div>
        <div className="hero-badge">
          <Sparkles size={16} />
          <span>PR PERFUME · COMING SOON</span>
        </div>
        <h1>
          PR Perfume
          <br />
          <span className="text-brand">กำลังจะเปิดตัวเร็ว ๆ นี้</span>
        </h1>
        <p className="coming-soon-desc">
          ธุรกิจน้ำหอมภายใต้กลุ่มบริษัท{" "}
          <strong>PR Global Group (PRGB)</strong>{" "}
          กำลังอยู่ในช่วงเตรียมความพร้อมเพื่อมอบประสบการณ์ความหอมสุดพิเศษให้กับคุณ
          อดใจรออีกนิด แล้วพบกันเร็ว ๆ นี้
        </p>
        <div className="coming-soon-status">
          <Clock size={18} />
          <span>Coming Soon · เตรียมพบกับคอลเลกชันน้ำหอมเร็ว ๆ นี้</span>
        </div>
        <div className="hero-actions coming-soon-actions">
          <a
            href={LINE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="button button-primary"
          >
            สอบถามข้อมูลเพิ่มเติมผ่าน LINE
            <MessageCircle size={18} />
          </a>
          <Link href="/" className="button button-outline">
            <ArrowLeft size={18} />
            กลับสู่หน้าแรก
          </Link>
        </div>
        <div className="coming-soon-phone">
          <a href={`tel:${PHONE}`}>
            <Phone size={16} />
            ติดต่อสอบถาม: {PHONE}
          </a>
        </div>
      </div>
    </section>
  );
}
