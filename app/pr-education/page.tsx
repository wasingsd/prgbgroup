import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Check,
  Compass,
  FileCheck,
  GraduationCap,
  Languages,
  MessageCircle,
  Phone,
  Users,
} from "lucide-react";
import LogoEducationFull from "@/app/assets/images/logo-education-full.png";
import MascotEducationHero from "@/app/assets/images/mascot-education-hero.png";
import MascotEducationBook from "@/app/assets/images/mascot-education-book.png";
import EducationPosterGallery from "@/components/EducationPosterGallery";
import { PR_EDU_BRAND } from "@/app/data/education";
import { EDU_LINE_URL, PHONE } from "@/app/utils/site";

const educationServices = [
  {
    icon: GraduationCap,
    title: "แนะแนวเรียนต่อปริญญาตรี–โท–เอก",
    text: "วางแผนเลือกมหาวิทยาลัยและสาขาวิชาชั้นนำในประเทศจีนที่ตรงกับเป้าหมายและความถนัด พร้อมดูแลการสมัครทุกขั้นตอน",
  },
  {
    icon: Languages,
    title: "คอร์สเรียนภาษาจีนระยะสั้น–ยาว",
    text: "หลักสูตรปรับพื้นฐานและพัฒนาทักษะภาษาจีนเข้มข้น (HSK) ณ มหาวิทยาลัยในประเทศจีน เหมาะสำหรับผู้เริ่มต้นและผู้ที่ต้องการต่อยอดธุรกิจ",
  },
  {
    icon: Compass,
    title: "Summer / Winter Camp ประเทศจีน",
    text: "ค่ายทัศนศึกษาและแลกเปลี่ยนวัฒนธรรมในจีน เปิดโลกทัศน์ ฝึกภาษาในสถานการณ์จริง พร้อมทีมงานดูแลอย่างใกล้ชิดตลอดโครงการ",
  },
  {
    icon: Award,
    title: "ยื่นขอทุนการศึกษา & วีซ่านักเรียน",
    text: "ให้คำปรึกษาเตรียมพอร์ตโฟลิโอ ยื่นขอทุนรัฐบาลจีนและทุนมหาวิทยาลัย พร้อมจัดการเอกสารและวีซ่านักเรียนครบจบในที่เดียว",
  },
];

const educationSteps = [
  {
    title: "ปรึกษาและประเมินเป้าหมายฟรี",
    text: "พูดคุยกับทีมที่ปรึกษา PR Education เพื่อค้นหาหลักสูตร มหาวิทยาลัย เมือง และงบประมาณที่เหมาะสมที่สุดสำหรับคุณ",
  },
  {
    title: "เตรียมเอกสารและยื่นสมัครเรียน / ขอทุน",
    text: "ทีมงานช่วยตรวจสอบ แปลเอกสาร ยื่นใบสมัคร และเตรียมความพร้อมสำหรับการสัมภาษณ์อย่างมืออาชีพ",
  },
  {
    title: "ดำเนินการวีซ่าและเตรียมตัวก่อนเดินทาง",
    text: "ดูแลการขอวีซ่านักเรียน จองตั๋วเครื่องบิน ปฐมนิเทศก่อนเดินทาง และประสานงานการรับเข้าหอพักในมหาวิทยาลัยจีน",
  },
];

const highlights = [
  "เครือข่ายมหาวิทยาลัยชั้นนำในเมืองหลักของจีน เช่น เฉิงตู อู่โจว เซินเจิ้น กวางโจว ปักกิ่ง และเซี่ยงไฮ้",
  "ร่วมมือกับพาร์ทเนอร์ CNBUDDY ดูแลน้อง ๆ ตั้งแต่ก้าวแรกสู่ประเทศจีนอย่างใกล้ชิด",
  "ดูแลครบวงจรตั้งแต่ยังไม่มีพื้นฐานภาษาจีน เอกสาร วีซ่า จนถึงวันเดินทางเข้าเรียน",
  "ผู้ปกครองอุ่นใจ มีทีมประสานงานทั้งในไทยและจีนคอยดูแลตลอดโปรแกรม",
];

export default function PrEducationPage() {
  return (
    <div className="edu-theme">
      <section className="cargo-hero edu-hero">
        <div className="site-container cargo-hero-grid">
          <div>
            <div className="edu-brand-lockup">
              <Image
                src={LogoEducationFull}
                alt={PR_EDU_BRAND.nameEn}
                width={215}
                height={68}
                priority
              />
            </div>
            <div className="hero-badge edu-badge">
              <GraduationCap size={16} />
              <span>{PR_EDU_BRAND.taglineEn}</span>
            </div>
            <h1 className="education-hero-title">
              เปิดประตูการศึกษา
              <br />
              <span className="text-edu">สู่อนาคตไร้พรมแดน</span>
            </h1>
            <p>
              <strong>{PR_EDU_BRAND.nameTh}</strong> ({PR_EDU_BRAND.nameEn})
              ภายใต้กลุ่มบริษัท PR Global Group
              บริการแนะแนวศึกษาต่อประเทศจีนทุกระดับชั้น คอร์สภาษาจีน และ Summer
              Camp คุณภาพ ดูแลครบทุกขั้นตอนอย่างใกล้ชิด
            </p>
            <div className="hero-actions">
              <a
                href="#education-programs"
                className="button button-edu"
              >
                ดูโปรแกรม Summer Camp 2027
                <ArrowRight size={18} />
              </a>
              <a
                href={EDU_LINE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="button button-edu-outline"
              >
                ปรึกษาวางแผนเรียนต่อฟรี
                <MessageCircle size={18} />
              </a>
            </div>
            <div className="cargo-route edu-route">
              <span>{PR_EDU_BRAND.nameEn}</span>
              <span aria-hidden="true">————</span>
              <GraduationCap size={20} />
              <span aria-hidden="true">————</span>
              <span>Partner: {PR_EDU_BRAND.partner}</span>
            </div>
          </div>
          <div className="cargo-hero-art edu-hero-art">
            <Image
              src={MascotEducationHero}
              alt="มาสคอตอัลปากาชุดครุยสีม่วง–ทอง PR Education ถือหนังสือ PR EDU"
              width={420}
              height={420}
              priority
              sizes="(max-width: 760px) 85vw, 38vw"
            />
            <span>
              <BookOpen size={19} />
              {PR_EDU_BRAND.taglineTh}
            </span>
          </div>
        </div>
      </section>

      <section id="education-programs" className="section-pad">
        <div className="site-container">
          <div className="section-heading heading-split">
            <div>
              <span className="eyebrow-tag text-edu">
                SUMMER CAMP & STUDY PROGRAMS 2027
              </span>
              <h2>
                โปรแกรมเรียนภาษาและค่ายจีน
                <br />
                <span className="text-edu">ที่เปิดรับสมัคร</span>
              </h2>
              <p>
                คลิกที่รูปโปสเตอร์เพื่อขยายดูรายละเอียดราคา กำหนดการ
                และรายการที่รวมทั้งหมด
              </p>
            </div>
            <a
              href={EDU_LINE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link edu-text-link"
            >
              สอบถามโปรโมชัน Early Bird ผ่าน LINE
              <ArrowUpRight size={18} />
            </a>
          </div>
          <EducationPosterGallery />
        </div>
      </section>

      <section id="education-services" className="section-pad edu-soft-section">
        <div className="site-container">
          <div className="section-heading">
            <h2>
              บริการด้านการศึกษา
              <br />
              <span className="text-edu">ที่ออกแบบเพื่อเป้าหมายของคุณ</span>
            </h2>
            <p>
              ไม่ว่าจะต้องการเรียนภาษา ศึกษาต่อระดับปริญญา หรือเปิดประสบการณ์ในจีน
              เราพร้อมดูแลทุกขั้นตอน
            </p>
          </div>
          <div className="cargo-services cargo-services-four edu-service-cards">
            {educationServices.map(({ icon: Icon, title, text }) => (
              <article className="cargo-service" key={title}>
                <div className="unit-icon-badge edu-icon-badge">
                  <Icon size={28} />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="site-container confidence-grid">
          <div className="confidence-art edu-mascot-frame">
            <Image
              src={MascotEducationBook}
              alt="มาสคอต PR Education อ่านหนังสือเตรียมพร้อมสู่มหาวิทยาลัยจีน"
              width={320}
              height={320}
              sizes="(max-width: 760px) 75vw, 30vw"
            />
            <div className="confidence-caption edu-caption">
              ที่ปรึกษาที่คุณไว้วางใจได้ทุกก้าว
            </div>
          </div>
          <div className="confidence-copy">
            <h2>
              ทำไมต้องวางแผนเรียนต่อจีน
              <br />
              กับ <span className="text-edu">PR Education</span>
            </h2>
            <p className="section-intro">
              เราผสานความเชี่ยวชาญด้านภาษา วัฒนธรรม และเครือข่ายในประเทศจีนของ
              PR Global Group เพื่อให้นักเรียนและผู้ปกครองมั่นใจได้มากที่สุด
            </p>
            <ul className="unit-check-list edu-check-list">
              {highlights.map((item) => (
                <li key={item}>
                  <Check size={18} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="hero-actions">
              <a
                href={EDU_LINE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="button button-edu"
              >
                สอบถามทุนและมหาวิทยาลัย
                <ArrowUpRight size={18} />
              </a>
              <Link href="/contact" className="button button-edu-outline">
                ฝากข้อมูลให้ติดต่อกลับ
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad edu-soft-section">
        <div className="site-container process-grid">
          <div className="process-intro">
            <h2>
              เริ่มต้นเส้นทางเรียนต่อจีน
              <br />
              <span className="text-edu">ใน 3 ขั้นตอนง่าย ๆ</span>
            </h2>
            <p>
              ลดความยุ่งยากเรื่องเอกสารและการติดต่อมหาวิทยาลัยในจีน
              ให้ทีมงานมืออาชีพช่วยดูแลคุณ
            </p>
            <div className="unit-highlight-box edu-highlight-box">
              <div>
                <FileCheck size={22} />
                <div>
                  <strong>ดูแลเอกสารครบถ้วน</strong>
                  <p>ตรวจเช็กใบสมัคร แปลเอกสาร และยื่นวีซ่าอย่างแม่นยำ</p>
                </div>
              </div>
              <div>
                <Users size={22} />
                <div>
                  <strong>มีทีมงานดูแลตลอดโปรแกรม</strong>
                  <p>พร้อมให้คำแนะนำทั้งก่อนเดินทางและระหว่างศึกษาในจีน</p>
                </div>
              </div>
            </div>
          </div>
          <div>
            <ol className="process-steps edu-steps">
              {educationSteps.map(({ title, text }, index) => (
                <li key={title}>
                  <span className="step-number">{index + 1}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <a
              href={EDU_LINE_URL}
              className="button button-edu"
              target="_blank"
              rel="noopener noreferrer"
            >
              ทัก LINE ปรึกษาทีมงาน PR Education
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </section>

      <section className="contact-banner edu-contact-banner">
        <div className="site-container contact-banner-inner">
          <div>
            <h2>พร้อมเริ่มต้นวางแผนเรียนต่อประเทศจีนหรือยัง?</h2>
            <p>
              ปรึกษาโปรแกรม Summer Camp 2027 ทุนการศึกษา และค่าใช้จ่ายกับทีมงาน{" "}
              {PR_EDU_BRAND.nameTh} ได้ฟรี
            </p>
          </div>
          <div className="banner-actions">
            <a
              href={EDU_LINE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-edu-white"
            >
              ปรึกษาผ่าน LINE
              <MessageCircle size={18} />
            </a>
            <a href={`tel:${PHONE}`} className="banner-phone">
              <Phone size={18} />
              {PHONE}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
