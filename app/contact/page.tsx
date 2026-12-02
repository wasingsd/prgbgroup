import Image from "next/image";
import {
  ArrowUpRight,
  Clock,
  GraduationCap,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Plane,
} from "lucide-react";
import Mascot from "@/app/assets/images/mascot-laptop.png";
import {
  EDU_LINE_URL,
  EMAIL,
  LINE_URL,
  PHONE,
  TIKTOK_URL,
  TRAVEL_LINE_URL,
  TRAVEL_URL,
} from "@/app/utils/site";

export default function ContactPage() {
  return (
    <>
      <section className="contact-page-heading">
        <div className="site-container">
          <h1>
            ทุกคำถาม
            <br />
            <span className="text-brand">เราพร้อมดูแล</span>
          </h1>
          <p>
            ติดต่อ PR Global Group เพื่อปรึกษาเรื่องนำเข้าสินค้า
            <br className="desktop-break" />
            การท่องเที่ยว และแนะแนวศึกษาต่อประเทศจีนแบบครบวงจร
          </p>
        </div>
      </section>
      <section className="contact-page-body">
        <div className="site-container contact-grid contact-grid-single">
          <div className="contact-info">
            <h2>คุยกับทีมงานของเรา</h2>
            <p>
              เลือกช่องทางที่สะดวก
              <br />
              ทีมงานพร้อมให้คำปรึกษาและช่วยเหลือคุณ
            </p>
            <div className="contact-line-actions">
              <a
                className="contact-line-card tone-cargo"
                href={LINE_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contact-line-icon">
                  <MessageCircle size={20} />
                </span>
                <span className="contact-line-text">
                  <strong>LINE PR Cargo</strong>
                  <small>@prcargo · นำเข้าสินค้าจีน–ไทย</small>
                </span>
                <ArrowUpRight className="contact-line-arrow" size={18} />
              </a>
              <a
                className="contact-line-card tone-travel"
                href={TRAVEL_LINE_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contact-line-icon">
                  <Plane size={20} />
                </span>
                <span className="contact-line-text">
                  <strong>LINE PR Travel</strong>
                  <small>ท่องเที่ยวและทัวร์ดูงานจีน–ไทย</small>
                </span>
                <ArrowUpRight className="contact-line-arrow" size={18} />
              </a>
              <a
                className="contact-line-card tone-education"
                href={EDU_LINE_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contact-line-icon">
                  <GraduationCap size={20} />
                </span>
                <span className="contact-line-text">
                  <strong>LINE PR Education</strong>
                  <small>แนะแนวเรียนต่อจีน & Summer Camp</small>
                </span>
                <ArrowUpRight className="contact-line-arrow" size={18} />
              </a>
            </div>
            <dl className="contact-details">
              <div>
                <dt>
                  <Phone size={19} />
                  โทรศัพท์
                </dt>
                <dd>
                  <a href={`tel:${PHONE}`}>{PHONE}</a>
                  <small>สายด่วน</small>
                </dd>
              </div>
              <div>
                <dt>
                  <Mail size={19} />
                  อีเมล
                </dt>
                <dd>
                  <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                </dd>
              </div>
              <div>
                <dt>
                  <MapPin size={19} />
                  ที่อยู่บริษัท
                </dt>
                <dd>กรุงเทพมหานคร, ประเทศไทย</dd>
              </div>
              <div>
                <dt>
                  <Clock size={19} />
                  เวลาทำการ
                </dt>
                <dd>จันทร์–ศุกร์: 09:00–18:00</dd>
              </div>
            </dl>
            <div className="contact-social">
              <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer">
                ติดตามบน TikTok
                <ArrowUpRight size={15} />
              </a>
              <a href={TRAVEL_URL} target="_blank" rel="noopener noreferrer">
                ไปเว็บไซต์ PR Travel
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
          <div className="confidence-art contact-mascot-card">
            <Image
              src={Mascot}
              alt="มาสคอต PR Global Group พร้อมตอบคำถามของคุณ"
              width={360}
              height={360}
              sizes="(max-width: 760px) 80vw, 32vw"
            />
            <div className="confidence-caption">
              ปรึกษาฟรี ทีมงานพร้อมดูแลทุกขั้นตอน
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
