import type { StaticImageData } from "next/image";
import PosterChengdu from "@/app/assets/images/edu-poster-chengdu.webp";
import PosterWuzhouShenzhen from "@/app/assets/images/edu-poster-wuzhou-shenzhen.webp";
import PosterWuzhou5D from "@/app/assets/images/edu-poster-wuzhou-5d.webp";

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
