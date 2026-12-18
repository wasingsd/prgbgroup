import type { StaticImageData } from "next/image";
import PosterChengdu from "@/app/assets/images/edu-poster-chengdu.webp";
import PosterWuzhouShenzhen from "@/app/assets/images/edu-poster-wuzhou-shenzhen.webp";
import PosterWuzhou5D from "@/app/assets/images/edu-poster-wuzhou-5d.webp";
import CityBeijing from "@/app/assets/images/city-beijing.jpg";
import CityShanghai from "@/app/assets/images/city-shanghai.jpg";
import CityGuangzhou from "@/app/assets/images/city-guangzhou.jpg";
import CityHangzhou from "@/app/assets/images/city-hangzhou.jpg";
import CityChengdu from "@/app/assets/images/city-chengdu.jpg";
import CityChongqing from "@/app/assets/images/city-chongqing.jpg";

export const PR_EDU_BRAND = {
  nameEn: "PR Global Education Group Co.,Ltd",
  nameTh: "บริษัท พีอาร์ โกลบอล เอ็ดดูเคชั่น กรุ๊ป จำกัด",
  shortName: "PR Education",
  taglineEn: "Your Future, Beyond Borders.",
  taglineTh: "เปิดประตูการศึกษา สู่อนาคตไร้พรมแดน",
  partner: "CNBUDDY",
  lineUrl: "https://lin.ee/VGQtnvIm",
  colors: {
    primary: "#6A1B9A",
    secondary: "#8E24AA",
    gold: "#FFD700",
    softGold: "#F9E27D",
    lavenderBg: "#FFF7FB",
    softPink: "#FFD6E5",
  },
} as const;

export type EducationPoster = {
  id: string;
  image: StaticImageData;
  title: string;
  subtitle: string;
  duration: string;
  dates: string;
  price: string;
  priceNote: string;
  eligibility: string;
  highlights: string[];
};

export const educationPosters: EducationPoster[] = [
  {
    id: "chengdu-20d",
    image: PosterChengdu,
    title: "เรียนจีน เที่ยวเฉิงตู",
    subtitle: "Chengdu International Studies University",
    duration: "20 วัน 19 คืน",
    dates: "28 มีนาคม – 16 เมษายน 2570",
    price: "79,900 บาท/ท่าน",
    priceNote: "Early Bird 7 ท่านแรก (ราคาปกติ 83,500 บาท)",
    eligibility: "อายุ 15–25 ปี · จำกัดเพียง 20 ที่นั่ง",
    highlights: [
      "รวมค่าเล่าเรียน · เกียรติบัตร 2 ใบ",
      "โรงแรม 4 ดาว · อาหาร 3 มื้อ/วัน",
      "รวมค่าเข้าสถานที่ · ประกันอุบัติเหตุและสุขภาพ",
      "มีทีมงานดูแลตลอด 20 วัน",
    ],
  },
  {
    id: "wuzhou-shenzhen-10d",
    image: PosterWuzhouShenzhen,
    title: "Summer Camp 2027 อู่โจวเรียน • เซินเจิ้นเที่ยว",
    subtitle: "ราคาเดียวครบตามโปรแกรม (รวม VAT 7% แล้ว)",
    duration: "10 วัน 9 คืน",
    dates: "21–30 มีนาคม 2570",
    price: "38,900 บาท/คน",
    priceNote: "แบ่งชำระได้ (มัดจำ 5,000 บาท + 2 งวด)",
    eligibility: "รับอายุ 13 ปีขึ้นไป (ต่ำกว่า 13 ปี มีผู้ปกครองร่วมเดินทาง 1 คน)",
    highlights: [
      "ตั๋วเครื่องบินไป–กลับ ไทย–จีน · รถไฟความเร็วสูงอู่โจว→เซินเจิ้น",
      "ที่พักโรงแรม (อู่โจว 6 คืน • เซินเจิ้น 3 คืน)",
      "ค่าเรียนภาษาจีนและกิจกรรมกับอาจารย์ชาวจีน",
      "รถรับ–ส่ง ไกด์ท้องถิ่น และประกันการเดินทาง",
    ],
  },
  {
    id: "wuzhou-5d",
    image: PosterWuzhou5D,
    title: "อู่โจว เปิดโลกภาษาจีน (WUZHOU · 梧州)",
    subtitle: "เรียนภาษาจีน • สัมผัสวัฒนธรรม • เปิดประสบการณ์ใหม่",
    duration: "5 วัน 4 คืน",
    dates: "31 มีนาคม – 4 เมษายน 2570 (กำหนดการเบื้องต้น)",
    price: "23,500 บาท/คน",
    priceNote: "แบ่งชำระ 2 งวด งวดละ 11,750 บาท",
    eligibility: "วันเดินทางรอยืนยัน · สอบถามจองสิทธิ์ล่วงหน้าได้",
    highlights: [
      "ตั๋วเครื่องบินไป–กลับ กรุงเทพฯ–กวางโจว",
      "รถบัสรับ–ส่งตลอดโปรแกรม",
      "ค่าเรียน อาจารย์ผู้สอน และกิจกรรมวัฒนธรรม",
      "โรงแรม 4 คืน (ห้องพักเตียงคู่) · อาหาร 3 มื้อ รวมบุฟเฟต์",
    ],
  },
];

export type UniversityProgram = {
  id: string;
  university: string;
  city: string;
  level: string;
  major: string;
  tuitionPerYear: number;
  budgetRange: string;
  scholarshipAvailable: boolean;
  highlight: string;
};

export const universityPrograms: UniversityProgram[] = [
  {
    id: "pku-lang",
    university: "Peking University / Beijing Language & Culture Univ.",
    city: "ปักกิ่ง",
    level: "คอร์สภาษาจีน",
    major: "ภาษาจีนและวัฒนธรรม",
    tuitionPerYear: 78000,
    budgetRange: "ไม่เกิน 150,000 บาท/ปี",
    scholarshipAvailable: true,
    highlight: "เมืองหลวงศูนย์กลางการศึกษา ใกล้ชิดแหล่งประวัติศาสตร์และเทคโนโลยี",
  },
  {
    id: "fudan-bus",
    university: "Fudan University / Shanghai University",
    city: "เซี่ยงไฮ้",
    level: "ปริญญาตรี",
    major: "บริหารธุรกิจและการค้าระหว่างประเทศ",
    tuitionPerYear: 115000,
    budgetRange: "150,000 - 250,000 บาท/ปี",
    scholarshipAvailable: true,
    highlight: "มหานครเศรษฐกิจระดับโลก โอกาสฝึกงานบริษัทข้ามชาติสูง",
  },
  {
    id: "sysu-med",
    university: "Sun Yat-sen University / Jinan University",
    city: "กวางโจว",
    level: "ปริญญาตรี",
    major: "การค้าระหว่างประเทศ / แพทยศาสตร์",
    tuitionPerYear: 88000,
    budgetRange: "ไม่เกิน 150,000 บาท/ปี",
    scholarshipAvailable: true,
    highlight: "เดินทางสะดวกจากไทย ค่าครองชีพสมเหตุสมผล เมืองการค้าสำคัญ",
  },
  {
    id: "zju-tech",
    university: "Zhejiang University",
    city: "หางโจว",
    level: "ปริญญาโท",
    major: "เทคโนโลยีสารสนเทศและ AI",
    tuitionPerYear: 125000,
    budgetRange: "150,000 - 250,000 บาท/ปี",
    scholarshipAvailable: true,
    highlight: "เมืองแห่งนวัตกรรมและ E-Commerce บรรยากาศการเรียนสวยงาม",
  },
  {
    id: "scu-lang",
    university: "Chengdu International Studies University",
    city: "เฉิงตู",
    level: "คอร์สภาษาจีน",
    major: "ภาษาจีนและวัฒนธรรม",
    tuitionPerYear: 65000,
    budgetRange: "ไม่เกิน 150,000 บาท/ปี",
    scholarshipAvailable: true,
    highlight: "ค่าครองชีพประหยัด ผู้คนเป็นมิตร อาหารอร่อย บรรยากาศน่าอยู่",
  },
  {
    id: "cqu-eng",
    university: "Chongqing University",
    city: "ฉงชิ่ง",
    level: "ปริญญาตรี",
    major: "วิศวกรรมศาสตร์และโลจิสติกส์",
    tuitionPerYear: 72000,
    budgetRange: "ไม่เกิน 150,000 บาท/ปี",
    scholarshipAvailable: true,
    highlight: "เมืองแห่งอนาคต ทุนรัฐบาลท้องถิ่นและทุนมหาวิทยาลัยสนับสนุนสูง",
  },
];

export const scholarshipUpdates = [
  {
    title: "ทุนรัฐบาลจีน (CSC)",
    status: "เปิดรับสมัคร",
    tone: "open",
    detail: "ครอบคลุมค่าเล่าเรียน ที่พัก และค่าครองชีพรายเดือน สำหรับระดับปริญญาตรี-โท-เอก",
  },
  {
    title: "ทุนมหาวิทยาลัย",
    status: "รับสมัครอยู่",
    tone: "active",
    detail: "ทุนลดหย่อนค่าเล่าเรียน 50% - 100% จากมหาวิทยาลัยพันธมิตรชั้นนำในจีน",
  },
  {
    title: "ทุนรัฐบาลท้องถิ่น",
    status: "เร็วๆ นี้",
    tone: "soon",
    detail: "ทุนสนับสนุนนักศึกษาต่างชาติประจำมณฑล เช่น ปักกิ่ง เซี่ยงไฮ้ เสฉวน กวางตุ้ง",
  },
  {
    title: "ทุนด้านภาษา (CIS / Confucious)",
    status: "รับสมัครอยู่",
    tone: "active",
    detail: "ทุนเรียนภาษาจีนระยะ 1 เทอม - 1 ปี พร้อมค่าหอพักและเบี้ยเลี้ยง",
  },
] as const;

export const upcomingIntakes = [
  {
    term: "เทอมมีนาคม 2027",
    termEn: "(Spring Intake)",
    deadline: "ปิดรับ: 31 ธ.ค. 2026",
    note: "เหมาะสำหรับหลักสูตรภาษาจีน 1 เทอม / 1 ปี และคอร์สปรับพื้นฐาน",
  },
  {
    term: "เทอมกันยายน 2027",
    termEn: "(Fall Intake)",
    deadline: "ปิดรับ: 31 พ.ค. 2027",
    note: "รอบเปิดรับหลักสำหรับปริญญาตรี-โท-เอก และทุนรัฐบาลจีน CSC",
  },
] as const;

export const studentJourneySteps = [
  { step: 1, title: "ปรึกษาและ\nประเมินคุณสมบัติ" },
  { step: 2, title: "เลือกหลักสูตร\nและมหาวิทยาลัย" },
  { step: 3, title: "จัดเตรียม\nเอกสาร" },
  { step: 4, title: "สมัครเรียน\nและสมัครทุน" },
  { step: 5, title: "รับผล\nการสมัคร" },
  { step: 6, title: "เตรียม\nวีซ่านักเรียน" },
  { step: 7, title: "เตรียมตัว\nก่อนเดินทาง" },
  { step: 8, title: "ดูแลหลัง\nเดินทางถึงจีน" },
] as const;

export const servicePackages = [
  {
    id: "basic",
    tier: "แพ็กเกจพื้นฐาน",
    name: "Basic",
    price: "9,900",
    popular: false,
    features: [
      "แนะแนวเลือกเมืองและมหาวิทยาลัยที่เหมาะสม",
      "ตรวจสอบและแนะนำการจัดเตรียมเอกสารสมัคร",
      "ยื่นใบสมัครเรียนกับมหาวิทยาลัย (สูงสุด 2 แห่ง)",
      "ติดตามผลการตอบรับเข้าเรียน (Admission Notice)",
    ],
  },
  {
    id: "standard",
    tier: "แพ็กเกจมาตรฐาน",
    name: "Standard",
    price: "19,900",
    popular: true,
    features: [
      "ทุกบริการในแพ็กเกจ Basic + สมัครได้สูงสุด 4 แห่ง",
      "แปลและรับรองเอกสารประกอบการสมัครเรียน & ทุน",
      "ดำเนินการยื่นขอวีซ่านักเรียน (X1 / X2) ครบขั้นตอน",
      "ปฐมนิเทศก่อนเดินทาง + แนะนำการเปิดบัญชีและซิมจีน",
    ],
  },
  {
    id: "premium",
    tier: "แพ็กเกจครบวงจร",
    name: "Premium",
    price: "29,900",
    popular: false,
    features: [
      "ดูแลครบทุกขั้นตอนแบบ VIP ทั้งสมัครเรียนและยื่นขอทุน",
      "จองตั๋วเครื่องบิน จองหอพัก และบริการรถรับที่สนามบินจีน",
      "ทีมงานประสานงาน CNBUDDY พาเข้าหอพักและลงทะเบียนเรียน",
      "ดูแลต่อเนื่องตลอดระยะเวลาที่ศึกษาในประเทศจีน",
    ],
  },
] as const;

export const studyDestinations = [
  {
    id: "beijing",
    nameTh: "ปักกิ่ง",
    nameEn: "Beijing",
    tag: "ศูนย์กลางการศึกษา & ประวัติศาสตร์",
    image: CityBeijing,
    summary: "รวมมหาวิทยาลัยระดับท็อปของจีน เช่น Peking University, Tsinghua, BLCU",
  },
  {
    id: "shanghai",
    nameTh: "เซี่ยงไฮ้",
    nameEn: "Shanghai",
    tag: "มหานครเศรษฐกิจระดับโลก",
    image: CityShanghai,
    summary: "เด่นด้านบริหารธุรกิจ การเงิน และเทคโนโลยี ทันสมัยระดับสากล",
  },
  {
    id: "guangzhou",
    nameTh: "กวางโจว",
    nameEn: "Guangzhou",
    tag: "เมืองการค้าใกล้ไทย",
    image: CityGuangzhou,
    summary: "เดินทางจากไทยเพียง ~2.5 ชม. โดดเด่นด้านการค้าและแพทยศาสตร์",
  },
  {
    id: "hangzhou",
    nameTh: "หางโจว",
    nameEn: "Hangzhou",
    tag: "เมืองนวัตกรรม & ธรรมชาติ",
    image: CityHangzhou,
    summary: "บ้านของ Alibaba และ Zhejiang University บรรยากาศทะเลสาบซีหู",
  },
  {
    id: "chengdu",
    nameTh: "เฉิงตู",
    nameEn: "Chengdu",
    tag: "เมืองแพนด้า & ค่าครองชีพคุ้มค่า",
    image: CityChengdu,
    summary: "เมืองน่าอยู่ ค่าครองชีพสบายกระเป๋า เหมาะกับการเริ่มต้นเรียนภาษา",
  },
  {
    id: "chongqing",
    nameTh: "ฉงชิ่ง",
    nameEn: "Chongqing",
    tag: "เมืองแห่งอนาคต & ทุนสูง",
    image: CityChongqing,
    summary: "เมืองเศรษฐกิจใหม่ทางตะวันตกเฉียงใต้ มีทุนการศึกษาสนับสนุนมาก",
  },
] as const;

export const educationActivities = [
  { id: "study-tour", title: "Study Tour", subtitle: "ทริปเยี่ยมชมมหาวิทยาลัย" },
  { id: "summer-camp", title: "Summer Camp", subtitle: "ค่ายภาษาจีน (ฤดูร้อน)" },
  { id: "winter-camp", title: "Winter Camp", subtitle: "ค่ายภาษาจีน (ฤดูหนาว)" },
  { id: "senior-trip", title: "Senior Trip", subtitle: "ทริปเรียนรู้สำหรับผู้สูงอายุ" },
  { id: "education-fair", title: "Education Fair", subtitle: "งานแนะแนวการศึกษา" },
  { id: "open-house", title: "Open House", subtitle: "กิจกรรมเปิดบ้านมหาวิทยาลัย" },
  { id: "webinar", title: "Webinar", subtitle: "สัมมนาออนไลน์" },
  { id: "roadshow", title: "School Roadshow", subtitle: "กิจกรรมแนะแนวตามโรงเรียน" },
] as const;

export const educationArticles = [
  {
    id: "hsk-guide",
    title: "HSK คืออะไร?",
    summary: "สำคัญต่อการเรียนต่อจีนอย่างไร ต้องสอบระดับไหนเพื่อขอทุน",
    tag: "คู่มือสอบภาษา",
    readTime: "3 นาที",
  },
  {
    id: "csc-scholarship",
    title: "รู้จักทุนรัฐบาลจีน (CSC)",
    summary: "โอกาสเรียนต่อฟรีพร้อมค่าครองชีพและที่พักจากรัฐบาลจีน",
    tag: "ทุนการศึกษา",
    readTime: "4 นาที",
  },
  {
    id: "checklist",
    title: "เตรียมเอกสารสมัครทุน",
    summary: "Checklist ฉบับมือใหม่ พร้อมคำแนะนำการเตรียมพอร์ตโฟลิโอ",
    tag: "เตรียมตัวสมัคร",
    readTime: "5 นาที",
  },
] as const;
