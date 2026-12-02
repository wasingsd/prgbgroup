import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import TikTokPost from "@/components/TikTokPost";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Building2,
  Check,
  Globe,
  GraduationCap,
  Languages,
  MapPin,
  MessageCircle,
  Monitor,
  PackageCheck,
  Phone,
  Plane,
  ShieldCheck,
  Ship,
  Sparkles,
  Ticket,
  TrendingUp,
  Truck,
  type LucideIcon,
} from "lucide-react";
import Mascot from "@/app/assets/images/mascot-telescope-box.png";
import MascotLaptop from "@/app/assets/images/mascot-laptop.png";
import MascotEducationHero from "@/app/assets/images/mascot-education-hero.png";
import MascotPerfume from "@/app/assets/images/mascot-business.png";
import LogoCargo from "@/app/assets/images/logo-cargo-new.png";
import LogoTravel from "@/app/assets/images/logo-travel-new.png";
import LogoEducation from "@/app/assets/images/logo-education.png";
import IconTransport from "@/app/assets/images/icon-transport.png";
import IconTax from "@/app/assets/images/icon-tax.png";
import IconWarehouse from "@/app/assets/images/icon-warehouse.png";
import TravelScene from "@/app/assets/images/home-banner-main.jpg";
import EducationPosterGallery from "@/components/EducationPosterGallery";
import { PR_EDU_BRAND } from "@/app/data/education";
import { LINE_URL, PHONE, TIKTOK_URL, TRAVEL_URL } from "@/app/utils/site";

type BusinessUnit = {
  id: string;
  name: string;
  badge: string;
  summary: string;
  href: string;
  external: boolean;
  cta: string;
  logo?: StaticImageData;
  mascot?: StaticImageData;
  icon: LucideIcon;
  tone: "cargo" | "travel" | "education" | "perfume";
};

const businessUnits: BusinessUnit[] = [
  {
    id: "pr-cargo",
    name: "PR Cargo",
    badge: "ขนส่ง & นำเข้า",
    summary: "นำเข้าสินค้าจีน–ไทย ทางรถและทางเรือ พร้อมเคลียร์ภาษีครบวงจร",
    href: "/pr-cargo",
    external: false,
    cta: "ดูบริการ",
    logo: LogoCargo,
    icon: Truck,
    tone: "cargo",
  },
  {
    id: "pr-travel",
    name: "PR Travel",
    badge: "ท่องเที่ยว & ดูงาน",
    summary: "ทัวร์ดูงานแฟร์ จีน–ไทย ล่ามเจรจาธุรกิจ และจัดกรุ๊ปส่วนตัว",
    href: TRAVEL_URL,
    external: true,
    cta: "ไปเว็บไซต์",
    logo: LogoTravel,
    icon: Plane,
    tone: "travel",
  },
  {
    id: "pr-education",
    name: "PR Education",
    badge: "เรียนต่อจีน",
    summary: "เปิดประตูการศึกษา สู่อนาคตไร้พรมแดน · แนะแนวเรียนต่อจีนและ Summer Camp",
    href: "/pr-education",
    external: false,
    cta: "ดูรายละเอียด",
    logo: LogoEducation,
    icon: GraduationCap,
    tone: "education",
  },
  {
    id: "pr-perfume",
    name: "PR Perfume",
    badge: "Coming Soon",
    summary: "ธุรกิจน้ำหอมภายใต้ PR Global Group เตรียมเปิดตัวเร็ว ๆ นี้",
    href: "/pr-perfume",
    external: false,
    cta: "เร็ว ๆ นี้",
    mascot: MascotPerfume,
    icon: Sparkles,
    tone: "perfume",
  },
];

const cargoServices = [
  {
    image: IconTransport,
    title: "ขนส่งด่วน ทางรถ / เรือ",
    text: "ทางรถ 3–5 วัน · ทางเรือ 12–15 วัน ปิดตู้ทุกวัน",
  },
  {
    image: IconTax,
    title: "เคลียร์ภาษี แบบเหมา",
    text: "เหมาจ่าย กิโล / คิว จบในราคาเดียว ไม่บานปลาย",
  },
  {
    image: IconWarehouse,
    title: "โกดังพักสินค้า 2 ประเทศ",
    text: "จุดรับสินค้าขนาดใหญ่ที่กวางโจวและกรุงเทพฯ",
  },
];
const advantages = [
  {
    icon: Monitor,
    title: "ติดตามสถานะ Real-time 24 ชม.",
    text: "เช็กสถานะสินค้าได้ทุกขั้นตอนผ่านระบบออนไลน์",
  },
  {
    icon: TrendingUp,
    title: "เรทราคาคุ้มค่า สำหรับ SME",
    text: "ช่วยลดต้นทุนและเพิ่มกำไรให้ธุรกิจคุณ",
  },
  {
    icon: ShieldCheck,
    title: "รับประกันสินค้า ปลอดภัย 100%",
    text: "ดูแลสินค้าทุกชิ้นอย่างใส่ใจเหมือนของเราเอง",
  },
];
const travelServices = [
  {
    icon: Ticket,
    title: "ทัวร์ดูงานแสดงสินค้า",
    text: "พาทัวร์งานแฟร์ระดับโลก พร้อมคำแนะนำตลอดทริป",
  },
  {
    icon: Languages,
    title: "ล่ามเจรจาธุรกิจ",
    text: "ล่ามมืออาชีพช่วยเจรจาการค้าให้คุณได้เปรียบ",
  },
  {
    icon: Plane,
    title: "จองตั๋วและที่พัก",
    text: "จัดการตั๋วเครื่องบินและโรงแรมครบจบในที่เดียว",
  },
  {
    icon: Globe,
    title: "จัดทริป Private Group",
    text: "ออกแบบโปรแกรมท่องเที่ยวส่วนตัวตามใจคุณ",
  },
];
const educationHighlights = [
  {
    icon: GraduationCap,
    title: "เรียนต่อปริญญาตรี–โท–เอก",
    text: "แนะแนวเลือกมหาวิทยาลัยชั้นนำในจีนที่ตรงกับเป้าหมายของคุณ",
  },
  {
    icon: Languages,
    title: "คอร์สภาษาจีน & Summer Camp",
    text: "หลักสูตรภาษาจีนระยะสั้น–ยาว และค่ายแลกเปลี่ยนวัฒนธรรมในจีน",
  },
  {
    icon: Award,
    title: "ยื่นขอทุนการศึกษา & วีซ่า",
    text: "ดูแลเอกสารสมัครเรียน ยื่นทุน และวีซ่านักเรียนครบจบในที่เดียว",
  },
];
const videos = [
  { id: "7545742823274892551", type: "video" },
  { id: "7448006782632381714", type: "photo" },
  { id: "7582104724971801874", type: "video" },
] as const;

export default function Home() {
  return (
    <>
      <section className="home-hero">
        <div className="site-container hero-grid">
          <div className="hero-copy">
            <div className="hero-badge">
              <Building2 size={16} />
              <span>PR GLOBAL GROUP (PRGB)</span>
            </div>
            <h1>
              เชื่อมต่อโลกธุรกิจ
              <br />
              <span>และการเดินทาง</span>
              <br />
              ของคุณ
            </h1>
            <p>
              กลุ่มบริษัท <strong>PRGB</strong> ดูแลครบจบทั้งนำเข้าสินค้าจีน–ไทย
              <br className="desktop-break" />
              ท่องเที่ยวดูงาน แนะแนวเรียนต่อจีน และธุรกิจน้ำหอม
            </p>
            <div className="hero-actions">
              <a href="#prgb-businesses" className="button button-primary">
                4 ธุรกิจในเครือ PRGB
                <ArrowRight size={18} />
              </a>
              <Link href="/pr-cargo" className="button button-outline">
                บริการ PR Cargo
                <ArrowRight size={18} />
              </Link>
            </div>
            <div className="hero-reassurance">
              <ShieldCheck size={18} />
              <span>โปร่งใส ใส่ใจ พร้อมให้คำปรึกษา</span>
              <a href={LINE_URL} target="_blank" rel="noopener noreferrer">
                คุยกับทีมงาน
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-destination">
              <span>
                <MapPin size={17} />
                CHINA
              </span>
              <span className="route-line" aria-hidden="true">
                <Truck size={22} />
              </span>
              <span>
                THAILAND
                <MapPin size={17} />
              </span>
            </div>
            <div className="hero-art">
              <Image
                src={Mascot}
                alt="มาสคอตอัลปากา PR Cargo หมวกแดง มองหาโอกาสใหม่จากกล่องพัสดุ"
                width={520}
                height={520}
                priority
                sizes="(max-width: 760px) 90vw, 42vw"
              />
            </div>
            <div className="hero-art-caption">
              <span>
                <PackageCheck size={21} />
                จากต้นทาง ถึงมือคุณ
              </span>
              <span>PR GLOBAL GROUP</span>
            </div>
          </div>
        </div>
        <div className="site-container">
          <div className="service-ribbon">
            <span>
              <Truck />
              ขนส่งทางรถ<span>3–5 วัน</span>
            </span>
            <span>
              <Ship />
              ขนส่งทางเรือ<span>12–15 วัน</span>
            </span>
            <span>
              <GraduationCap />
              แนะแนวเรียนต่อจีน
            </span>
            <span>
              <Sparkles />
              PR Perfume<span>Coming Soon</span>
            </span>
          </div>
        </div>
      </section>

      <section id="prgb-businesses" className="section-pad section-soft">
        <div className="site-container">
          <div className="prgb-intro-header">
            <div>
              <span className="eyebrow-tag">WHO WE ARE</span>
              <h2>
                <span className="text-brand">PRGB</span> ทำอะไรบ้าง?
              </h2>
            </div>
            <p>
              เราเชื่อมโยงโอกาสไทย–จีนอย่างครบวงจร ผ่าน{" "}
              <strong>4 ธุรกิจหลักในเครือ</strong>
            </p>
          </div>

          <div className="business-unit-grid">
            {businessUnits.map(
              ({
                id,
                name,
                summary,
                href,
                external,
                cta,
                logo,
                mascot,
                icon: Icon,
                tone,
              }) => {
                const cardContent = (
                  <>
                    <div className="business-unit-visual">
                      {logo ? (
                        <Image
                          src={logo}
                          alt={`โลโก้ ${name}`}
                          width={220}
                          height={220}
                          sizes="(max-width: 760px) 130px, 220px"
                          className="business-unit-logo"
                        />
                      ) : mascot ? (
                        <Image
                          src={mascot}
                          alt={`มาสคอต ${name}`}
                          width={220}
                          height={220}
                          sizes="(max-width: 760px) 130px, 220px"
                          className="business-unit-mascot"
                        />
                      ) : (
                        <Icon size={48} />
                      )}
                    </div>
                    <h3>{name}</h3>
                    <p className="business-unit-desc">{summary}</p>
                    <div className="business-unit-footer">
                      <span className="business-unit-cta">
                        {cta}
                        {external ? (
                          <ArrowUpRight size={17} />
                        ) : (
                          <ArrowRight size={17} />
                        )}
                      </span>
                    </div>
                  </>
                );

                return external ? (
                  <a
                    key={id}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`business-unit-card tone-${tone}`}
                    aria-label={name}
                  >
                    {cardContent}
                  </a>
                ) : (
                  <Link
                    key={id}
                    href={href}
                    className={`business-unit-card tone-${tone}`}
                    aria-label={name}
                  >
                    {cardContent}
                  </Link>
                );
              },
            )}
          </div>
        </div>
      </section>

      <section id="education" className="section-pad education-home-section">
        <div className="site-container">
          <div className="confidence-grid">
            <div className="confidence-art edu-mascot-frame">
              <Image
                src={MascotEducationHero}
                alt="มาสคอตอัลปากาชุดครุยสีม่วง–ทอง PR Education ถือหนังสือ PR EDU"
                width={380}
                height={380}
                sizes="(max-width: 760px) 80vw, 34vw"
              />
              <div className="confidence-caption edu-caption">
                {PR_EDU_BRAND.taglineTh}
              </div>
            </div>
            <div className="confidence-copy">
              <span className="eyebrow-tag text-edu">
                PR EDUCATION GROUP · {PR_EDU_BRAND.taglineEn}
              </span>
              <h2>
                เปิดประตูการศึกษา
                <br />
                กับ <span className="text-edu">PR Education</span>
              </h2>
              <p className="section-intro">
                {PR_EDU_BRAND.nameTh} — แนะแนวเรียนต่อจีนและค่ายภาษาครบวงจร
              </p>
              <div className="advantage-list edu-advantage-list">
                {educationHighlights.map(({ icon: Icon, title, text }) => (
                  <div key={title}>
                    <Icon size={24} />
                    <div>
                      <h3>{title}</h3>
                      <p>{text}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link href="/pr-education" className="text-link edu-text-link">
                ดูหลักสูตรและโปรโมชัน PR Education ทั้งหมด
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          <div className="home-edu-posters">
            <div className="section-heading heading-split home-edu-posters-head">
              <div>
                <h3>
                  โปรแกรม <span className="text-edu">Summer Camp 2027</span>{" "}
                  ที่เปิดรับสมัคร
                </h3>
                <p>คลิกที่โปสเตอร์เพื่อขยายดูรายละเอียดเต็ม</p>
              </div>
              <Link
                href="/pr-education#education-programs"
                className="text-link edu-text-link"
              >
                ดูรายละเอียดทุกโปรแกรม
                <ArrowRight size={18} />
              </Link>
            </div>
            <EducationPosterGallery compact />
          </div>
        </div>
      </section>

      <section id="services" className="section-pad">
        <div className="site-container">
          <div className="section-heading heading-split">
            <div>
              <h2>
                ทุกเรื่องนำเข้า
                <br />
                <span className="text-brand">ให้ PR Cargo ดูแล</span>
              </h2>
              <p>
                บริการขนส่งนำเข้าสินค้าจีน–ไทย ครบวงจร
                <br />
                สำหรับพ่อค้าแม่ค้าออนไลน์และธุรกิจทุกขนาด
              </p>
            </div>
            <Link href="/pr-cargo" className="text-link">
              ดูบริการและอัตราค่าขนส่ง
              <ArrowRight size={18} />
            </Link>
          </div>
          <div className="cargo-services">
            {cargoServices.map(({ image, title, text }) => (
              <article key={title} className="cargo-service">
                <div className="service-art">
                  <Image
                    src={image}
                    alt=""
                    width={190}
                    height={160}
                    sizes="190px"
                  />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="section-pad section-soft">
        <div className="site-container confidence-grid">
          <div className="confidence-art">
            <Image
              src={MascotLaptop}
              alt="มาสคอต PR Cargo พร้อมดูแลและติดตามสินค้าของคุณ"
              width={430}
              height={430}
              sizes="(max-width: 760px) 80vw, 34vw"
            />
            <div className="confidence-caption">
              ดูแลใส่ใจ ทุกขั้นตอนการนำเข้า
            </div>
          </div>
          <div className="confidence-copy">
            <h2>
              มากกว่าการขนส่ง
              <br />
              คือความใส่ใจในธุรกิจคุณ
            </h2>
            <p className="section-intro">ทำไมต้องนำเข้ากับ PR Cargo?</p>
            <div className="advantage-list">
              {advantages.map(({ icon: Icon, title, text }) => (
                <div key={title}>
                  <Icon size={24} />
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/pr-cargo/#rates" className="text-link">
              ดูอัตราค่าบริการ
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section id="travel" className="section-pad travel-section">
        <div className="site-container">
          <div className="travel-intro">
            <div>
              <h2>
                เปิดโลกธุรกิจ
                <br />
                และการเดินทางกับ <span className="text-brand">PR Travel</span>
              </h2>
              <p>
                บริการท่องเที่ยวและดูงาน โดยทีมงานมืออาชีพ
                <br />
                ที่เข้าใจทุกความต้องการของคุณ
              </p>
            </div>
            <a
              href={TRAVEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-outline"
            >
              ดูโปรแกรมทัวร์ทั้งหมด
              <ArrowUpRight size={18} />
            </a>
          </div>
          <div className="travel-layout">
            <div className="travel-picture">
              <Image
                src={TravelScene}
                alt="เส้นทางขนส่งจีน–ไทยและประสบการณ์ท่องเที่ยวประเทศจีน"
                fill
                sizes="(max-width: 760px) 90vw, 45vw"
              />
              <div className="travel-picture-caption">
                <MapPin size={20} />
                <span>
                  China & Beyond
                  <small>
                    เชี่ยวชาญเส้นทางจีน เข้าถึงแหล่งค้าส่ง
                    <br />
                    และสถานที่ท่องเที่ยว Unseen
                  </small>
                </span>
              </div>
            </div>
            <div className="travel-service-list">
              {travelServices.map(({ icon: Icon, title, text }) => (
                <div key={title}>
                  <Icon size={23} />
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="travel-promise">
            <div>
              <h3>เพื่อนคู่คิดในการเดินทางและธุรกิจ</h3>
              <p>
                ทีมงานมีความเชี่ยวชาญในพื้นที่จริง พร้อมดูแลคุณตลอดการเดินทาง
              </p>
            </div>
            <ul>
              {[
                "ประสบการณ์จริง · เชี่ยวชาญเส้นทางจีน",
                "บริการ VIP · ดูแลตลอดทริป",
                "Business Matching · ต่อยอดธุรกิจ",
                "Custom Program · ออกแบบได้ตามใจ",
              ].map((text) => (
                <li key={text}>
                  <Check size={16} />
                  {text}
                </li>
              ))}
            </ul>
          </div>
          <div className="travel-close">
            <p>มีไอเดียทริปในใจ แต่ยังไม่รู้จะเริ่มอย่างไร?</p>
            <a
              className="text-link"
              href={TRAVEL_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              ให้ทีมงาน PRGB ช่วยออกแบบทริปให้คุณ
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </section>

      <section id="updates" className="section-pad section-soft">
        <div className="site-container">
          <div className="section-heading heading-split">
            <div>
              <h2>
                อัปเดตบรรยากาศจริง
                <br />
                <span className="text-brand">ผ่าน TikTok ของเรา</span>
              </h2>
              <p>ชมผลงาน การขนส่งจริง และประสบการณ์จากลูกค้า</p>
            </div>
            <a
              href={TIKTOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              ดูวิดีโอทั้งหมด
              <ArrowUpRight size={18} />
            </a>
          </div>
          <div className="social-grid">
            {videos.map(({ id, type }) => (
              <TikTokPost key={id} id={id} type={type} />
            ))}
          </div>
        </div>
      </section>

      <section className="contact-banner">
        <div className="site-container contact-banner-inner">
          <div>
            <h2>พร้อมยกระดับธุรกิจของคุณหรือยัง?</h2>
            <p>
              ปรึกษาเราเรื่องการนำเข้าและการเดินทาง ให้ทุกก้าวของคุณง่ายขึ้น
            </p>
          </div>
          <div className="banner-actions">
            <Link href="/contact" className="button button-white">
              ติดต่อทีมงาน
              <ArrowRight size={18} />
            </Link>
            <a href={`tel:${PHONE}`} className="banner-phone">
              <Phone size={18} />
              {PHONE}
            </a>
          </div>
          <MessageCircle
            className="banner-decoration"
            size={155}
            aria-hidden="true"
          />
        </div>
      </section>
    </>
  );
}
