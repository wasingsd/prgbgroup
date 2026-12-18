import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Info,
  MessageCircle,
  Package,
  Plane,
  Ship,
  Sparkles,
  Truck,
} from "lucide-react";
import CargoHeroBg from "@/app/assets/images/cargo-hero-bg.jpg";
import CargoRatesBg from "@/app/assets/images/cargo-rates-bg.jpg";
import CargoRateSea from "@/app/assets/images/cargo-rate-sea.jpg";
import CargoRateRoad from "@/app/assets/images/cargo-rate-road.jpg";
import IconTruck from "@/app/assets/images/icon-truck-custom.png";
import IconTransport from "@/app/assets/images/icon-transport.png";
import IconTax from "@/app/assets/images/icon-tax.png";
import IconWarehouse from "@/app/assets/images/icon-warehouse.png";
import Mascot from "@/app/assets/images/mascot-laptop.png";
import ShippingCalculator from "@/components/ShippingCalculator";
import { CARGO_URL, LINE_URL, PHONE } from "@/app/utils/site";
import Platform1 from "@/app/assets/images/platform-1.png";
import Platform2 from "@/app/assets/images/platform-2.png";
import Platform3 from "@/app/assets/images/platform-3.png";
import Platform4 from "@/app/assets/images/platform-4.png";
import Platform5 from "@/app/assets/images/platform-5.png";
import Platform6 from "@/app/assets/images/platform-6.png";
import Platform7 from "@/app/assets/images/platform-7.png";
import Platform8 from "@/app/assets/images/platform-8.png";
import Platform9 from "@/app/assets/images/platform-9.png";
import Platform10 from "@/app/assets/images/platform-10.png";

const platforms = [
  { image: Platform1, name: "Alibaba" },
  { image: Platform2, name: "Taobao" },
  { image: Platform3, name: "Tmall" },
  { image: Platform4, name: "1688" },
  { image: Platform5, name: "Yiwugo" },
  { image: Platform6, name: "Vipshop" },
  { image: Platform7, name: "Banggood" },
  { image: Platform8, name: "AliExpress" },
  { image: Platform9, name: "JD.com" },
  { image: Platform10, name: "Pinduoduo" },
];
const services = [
  {
    image: IconTruck,
    title: "ขนส่งทางรถ",
    text: "รวดเร็วทันใจ เหมาะกับสินค้าด่วน ใช้เวลาเพียง 3–5 วัน",
  },
  {
    image: IconTransport,
    title: "ขนส่งทางเรือ",
    text: "ประหยัดต้นทุน เหมาะกับสินค้าจำนวนมาก ปิดตู้เหมา (FCL) หรือฝากส่ง (LCL)",
  },
  {
    image: IconTax,
    title: "พิธีการศุลกากร",
    text: "ดูแลเอกสารนำเข้า–ส่งออก และเคลียร์ภาษีอย่างถูกต้องครบถ้วน",
  },
  {
    image: IconWarehouse,
    title: "โกดังพักสินค้า",
    text: "มีจุดรับสินค้าขนาดใหญ่ทั้งที่กวางโจวและกรุงเทพฯ พร้อมระบบจัดการสต็อก",
  },
];
const shippingRates = [
  {
    mode: "sea",
    title: "ขนส่งทางเรือ (จีน–ไทย)",
    subtitle: "ประหยัดต้นทุน · 12–15 วัน",
    icon: Ship,
    rows: [
      { type: "ทั่วไป", volume: "4,000", weight: "20" },
      { type: "มอก.", volume: "4,900", weight: "45" },
      { type: "พิเศษ", volume: "7,000", weight: "70" },
      { type: "อย.", volume: "6,000", weight: "45" },
    ],
  },
  {
    mode: "road",
    title: "ขนส่งทางรถ (จีน–ไทย)",
    subtitle: "รวดเร็วทันใจ · 3–5 วัน",
    icon: Truck,
    rows: [
      { type: "ทั่วไป", volume: "6,000", weight: "30" },
      { type: "มอก.", volume: "7,000", weight: "55" },
      { type: "พิเศษ", volume: "8,300", weight: "75" },
      { type: "อย.", volume: "8,000", weight: "55" },
    ],
  },
];
const steps = [
  {
    title: "สมัครสมาชิก",
    text: "รับรหัสลูกค้า (Mark) ประจำตัวฟรี! สำหรับนำไปเขียนจ่าหน้าซองพัสดุ",
  },
  {
    title: "สั่งสินค้า & ส่งเข้าโกดัง",
    text: "ช้อปจากเว็บจีนได้ทุกเว็บ ระบุที่อยู่โกดังและรหัสลูกค้าให้ถูกต้อง แล้วแจ้ง Tracking ในระบบ",
  },
  {
    title: "รอรับของหน้าบ้าน",
    text: "ชำระค่าขนส่งเมื่อของถึงไทย ทีมงานจัดส่งให้ถึงมือ รวดเร็ว ปลอดภัย",
  },
];

export default function PrCargoPage() {
  return (
    <div className="bg-gradient-to-b from-white via-[#fafafa] to-white">
      {/* Modern Hero Section with BG Image + Gradient + China & Korea Routes */}
      <section className="relative overflow-hidden border-b border-red-100/80 py-10 lg:py-14">
        <Image
          src={CargoHeroBg}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/95 via-white/88 to-white/65"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-red-500/10 blur-3xl"
        />

        <div className="site-container relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Main Routes & CTA */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-50 border border-red-200/80 text-[#d81926] text-xs font-bold shadow-xs">
              <Sparkles className="w-3.5 h-3.5" />
              <span>PR CARGO · นำเข้าสินค้าจีน–ไทย และ เกาหลี–ไทย</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight text-gray-900">
              นำเข้าสินค้า
              <span className="text-[#d81926]"> จีน &amp; เกาหลี</span>
              <br />
              ครบ จบ ในที่เดียว
            </h1>

            <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-xl">
              บริการนำเข้า–ส่งออกแบบครบวงจร พร้อมเคลียร์ภาษีและเดินพิธีการศุลกากร
              รวดเร็ว ปลอดภัย ตรวจสอบสถานะได้ 24 ชม.
            </p>

            {/* Primary Route Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-2xl bg-white/90 backdrop-blur-md p-4 border border-red-100 shadow-sm space-y-2">
                <div className="flex items-center gap-2 text-xs font-extrabold text-[#d81926] uppercase tracking-wide">
                  <Truck className="w-4 h-4" />
                  <span>ขนส่งจากจีนมาไทย</span>
                </div>
                <p className="text-sm font-bold text-gray-900">
                  โดย ทางรถ และ ทางเรือ
                </p>
                <p className="text-xs text-gray-500">
                  ทางรถ 3–5 วัน · ทางเรือ 12–15 วัน
                </p>
              </div>

              <div className="rounded-2xl bg-white/90 backdrop-blur-md p-4 border border-red-100 shadow-sm space-y-2">
                <div className="flex items-center gap-2 text-xs font-extrabold text-[#d81926] uppercase tracking-wide">
                  <Plane className="w-4 h-4" />
                  <span>ขนส่งจากเกาหลีมาไทย</span>
                </div>
                <p className="text-sm font-bold text-gray-900">
                  โดย ทางเครื่องบิน และ ทางเรือ
                </p>
                <p className="text-xs text-gray-500">
                  ทางแอร์ 4–6 วัน · ทางเรือ 20–25 วัน
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={LINE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="button button-primary shadow-md"
              >
                ขอเรทราคา / ฝากสั่งซื้อ
                <MessageCircle size={18} />
              </a>
              <a
                href="#rates"
                className="button button-outline bg-white/90 backdrop-blur-sm"
              >
                ดูอัตราค่าขนส่ง &amp; คำนวณราคา
                <ArrowRight size={18} />
              </a>
            </div>
          </div>

          {/* Right: Korea Import Service Glass Card */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl bg-white/92 backdrop-blur-md border border-red-100 shadow-xl p-5 sm:p-7 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-4">
                <div>
                  <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider text-[#d81926] bg-red-50 px-2.5 py-0.5 rounded-full mb-1">
                    Korea Import Service
                  </span>
                  <h2 className="text-lg sm:text-xl font-extrabold text-gray-900">
                    บริการนำเข้าสินค้าจากเกาหลี | PR Cargo
                  </h2>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-extrabold">
                  ฟรี! ค่าบริการกดสั่งซื้อ
                </span>
              </div>

              <p className="text-xs sm:text-sm font-semibold text-gray-700 bg-gradient-to-r from-red-50/80 to-amber-50/50 rounded-xl px-4 py-2.5 border border-red-100/70">
                ทางเรามีบริการกดสั่งซื้อสินค้าจากเว็บไซต์เกาหลีให้ลูกค้า
                โดยไม่มีค่าบริการในการกดสั่งซื้อ
              </p>

              {/* Korea Shipping Rates */}
              <div className="space-y-2.5">
                <p className="text-xs sm:text-sm font-extrabold text-gray-900 flex items-center gap-2">
                  <Package className="w-4 h-4 text-[#d81926]" />
                  ค่าขนส่งจากเกาหลีมาไทย
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex items-center gap-3 rounded-2xl bg-gradient-to-br from-rose-50 to-white p-3.5 border border-red-100">
                    <div className="w-10 h-10 rounded-xl bg-[#d81926] text-white flex items-center justify-center flex-shrink-0">
                      <Plane className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-500">ทางแอร์</p>
                      <p className="text-base font-extrabold text-[#d81926]">
                        450 บาท/กก.
                      </p>
                      <p className="text-[11px] text-gray-600">
                        ใช้เวลาประมาณ 4–6 วัน
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 rounded-2xl bg-gradient-to-br from-slate-50 to-white p-3.5 border border-gray-200">
                    <div className="w-10 h-10 rounded-xl bg-gray-900 text-white flex items-center justify-center flex-shrink-0">
                      <Ship className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-500">ทางเรือ</p>
                      <p className="text-base font-extrabold text-gray-900">
                        200 บาท/กก.
                      </p>
                      <p className="text-[11px] text-gray-600">
                        ใช้เวลาประมาณ 20–25 วัน
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* 4-Step Korea Ordering */}
              <div className="space-y-2.5 pt-1">
                <p className="text-xs sm:text-sm font-extrabold text-gray-900">
                  ขั้นตอนการฝากสั่ง
                </p>
                <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-gray-700">
                  {[
                    "ส่งลิงก์หรือรูปสินค้าที่ต้องการให้แอดมิน",
                    "แอดมินคำนวณยอดสินค้าเป็นเงินบาทและแจ้งยอดชำระ (ไม่รวมค่าขนส่ง)",
                    "ลูกค้าชำระค่าสินค้าและเลือกช่องทางขนส่ง",
                    "เมื่อสินค้าถึงไทย แอดมินแจ้งค่าขนส่งและขอที่อยู่สำหรับจัดส่งภายในไทยค่ะ",
                  ].map((stepText, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 rounded-xl bg-gray-50/90 p-2.5 border border-gray-100"
                    >
                      <span className="w-5 h-5 rounded-full bg-[#d81926] text-white text-[11px] font-extrabold flex items-center justify-center flex-shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="leading-snug font-medium">
                        {stepText}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="section-pad">
        <div className="site-container">
          <div className="section-heading">
            <h2>
              บริการที่พร้อมดูแล
              <br />
              <span className="text-brand">ทุกขั้นตอนการนำเข้า</span>
            </h2>
            <p>เลือกวิธีขนส่งให้เหมาะกับสินค้า ที่เหลือให้เราช่วยดูแล</p>
          </div>
          <div className="cargo-services cargo-services-four">
            {services.map(({ image, title, text }) => (
              <article className="cargo-service" key={title}>
                <div className="service-art">
                  <Image
                    src={image}
                    alt=""
                    width={180}
                    height={150}
                    sizes="180px"
                  />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="rates"
        className="relative overflow-hidden section-pad border-y border-gray-100"
      >
        <Image
          src={CargoRatesBg}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-80"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#f8fafc]/75 via-transparent to-[#f8fafc]/85"
        />
        <div className="site-container relative z-10 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-100 text-[#d81926] text-xs font-extrabold uppercase tracking-wider">
                China → Thailand Rates
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
                อัตราค่าขนส่งสินค้า{" "}
                <span className="text-[#d81926]">(เฉพาะจีนมาไทย)</span>
              </h2>
              <p className="text-sm sm:text-base text-gray-600">
                อัตราค่าขนส่งเฉพาะเส้นทางจีน–ไทย ราคาโปร่งใส ชัดเจน
                เลือกได้ตามงบประมาณและความเร็วที่ต้องการ
              </p>
            </div>
            <a
              href={LINE_URL}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-red-200 text-[#d81926] text-xs sm:text-sm font-bold shadow-xs hover:bg-red-50 transition self-start sm:self-auto"
              target="_blank"
              rel="noopener noreferrer"
            >
              ขอใบเสนอราคาสำหรับสินค้าของคุณ
              <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {shippingRates.map(
              ({ mode, title, subtitle, icon: Icon, rows }) => (
                <article
                  key={mode}
                  className="rounded-3xl bg-white border border-gray-200/80 shadow-[0_12px_36px_rgba(15,23,42,0.06)] overflow-hidden transition hover:shadow-[0_16px_44px_rgba(15,23,42,0.09)]"
                >
                  <header className="relative overflow-hidden px-6 py-6 flex items-center justify-between gap-4 text-white">
                    <Image
                      src={mode === "sea" ? CargoRateSea : CargoRateRoad}
                      alt=""
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover object-center"
                    />
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 ${
                        mode === "sea"
                          ? "bg-gradient-to-r from-[#0f172a]/92 via-[#0f172a]/70 to-transparent"
                          : "bg-gradient-to-r from-[#b91c1c]/92 via-[#d81926]/65 to-transparent"
                      }`}
                    />
                    <div className="relative z-10 flex items-center gap-3.5">
                      <div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/25 flex items-center justify-center flex-shrink-0">
                        <Icon size={24} className="text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg sm:text-xl font-extrabold leading-tight">
                          {title}
                        </h3>
                        <p className="text-xs sm:text-sm text-white/90 font-medium mt-0.5">
                          {subtitle}
                        </p>
                      </div>
                    </div>
                    <span className="relative z-10 hidden sm:inline-flex px-3 py-1 rounded-full bg-black/25 backdrop-blur-sm border border-white/25 text-[11px] font-bold tracking-wide">
                      {mode === "sea" ? "SEA FREIGHT" : "LAND EXPRESS"}
                    </span>
                  </header>

                  <div
                    className="p-4 sm:p-5"
                    role="region"
                    aria-label={`ตารางอัตรา${title}`}
                    tabIndex={0}
                  >
                    <table className="w-full text-left border-collapse">
                      <caption className="sr-only">
                        อัตราค่าบริการ{title}
                      </caption>
                      <thead>
                        <tr className="border-b border-gray-100 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-gray-500">
                          <th scope="col" className="py-2.5 px-3">
                            ประเภทสินค้า
                          </th>
                          <th scope="col" className="py-2.5 px-3 text-right">
                            ฿ / ปริมาตร (CBM)
                          </th>
                          <th scope="col" className="py-2.5 px-3 text-right">
                            ฿ / กิโลกรัม
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 text-sm">
                        {rows.map((row) => (
                          <tr
                            key={row.type}
                            className="hover:bg-red-50/40 transition-colors"
                          >
                            <th scope="row" className="py-3.5 px-3 font-bold">
                              <span
                                className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-extrabold ${
                                  row.type === "ทั่วไป"
                                    ? "bg-slate-100 text-slate-700"
                                    : row.type === "มอก."
                                      ? "bg-amber-50 text-amber-800 border border-amber-200/70"
                                      : row.type === "พิเศษ"
                                        ? "bg-red-50 text-[#d81926] border border-red-200/70"
                                        : "bg-sky-50 text-sky-800 border border-sky-200/70"
                                }`}
                              >
                                {row.type}
                              </span>
                            </th>
                            <td className="py-3.5 px-3 text-right font-extrabold text-gray-900 tabular-nums">
                              {row.volume}{" "}
                              <span className="text-xs font-semibold text-gray-400">
                                ฿
                              </span>
                            </td>
                            <td className="py-3.5 px-3 text-right font-extrabold text-[#d81926] tabular-nums">
                              {row.weight}{" "}
                              <span className="text-xs font-semibold text-gray-400">
                                ฿
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </article>
              ),
            )}
          </div>

          <div className="flex items-start sm:items-center gap-3 rounded-2xl bg-white/90 border border-red-100 px-5 py-3.5 shadow-xs text-xs sm:text-sm text-gray-600">
            <Info size={19} className="text-[#d81926] flex-shrink-0 mt-0.5 sm:mt-0" />
            <p className="leading-relaxed">
              <strong className="text-gray-900">หมายเหตุ:</strong>{" "}
              ราคาอาจเปลี่ยนแปลงตามสภาวะตลาดและน้ำหนักจริงของสินค้า ·
              สอบถามข้อมูลเพิ่มเติมและขอใบเสนอราคาได้ที่{" "}
              <a
                href={`tel:${PHONE}`}
                className="font-extrabold text-[#d81926] hover:underline"
              >
                {PHONE}
              </a>
            </p>
          </div>

          <ShippingCalculator />
        </div>
      </section>

      <section className="section-pad">
        <div className="site-container process-grid">
          <div className="process-intro">
            <h2>
              เริ่มนำเข้าได้ง่าย ๆ<br />
              <span className="text-brand">สมัคร · สั่ง · รอรับ</span>
            </h2>
            <p>
              ขั้นตอนสั่งของกับ PR Cargo
              <br />
              ที่เหลือเราจัดการให้
            </p>
            <Image
              src={Mascot}
              alt="มาสคอต PR Cargo ช่วยแนะนำการสมัครสมาชิกและสั่งซื้อสินค้า"
              width={300}
              height={300}
              sizes="(max-width: 760px) 220px, 300px"
            />
          </div>
          <div>
            <ol className="process-steps">
              {steps.map(({ title, text }, index) => (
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
              href={CARGO_URL}
              className="button button-primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              สมัครสมาชิก / เข้าสู่ระบบ
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </section>

      <section className="section-pad section-soft">
        <div className="site-container">
          <div className="section-heading text-center">
            <h2>รองรับทุกแพลตฟอร์มชั้นนำจากจีน</h2>
            <p>สั่งได้ทุกเว็บ นำเข้าด่วนทันใจ ครบ จบ ในที่เดียว</p>
          </div>
          <div className="platform-grid">
            {platforms.map(({ image, name }) => (
              <div key={name}>
                <Image
                  src={image}
                  alt={name}
                  width={180}
                  height={85}
                  sizes="(max-width: 760px) 35vw, 15vw"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="contact-banner">
        <div className="site-container contact-banner-inner">
          <div>
            <h2>เรื่องนำเข้า คุยกับเราได้เลย</h2>
            <p>
              แจ้งประเภทสินค้าและวิธีขนส่งที่ต้องการ เพื่อขอคำแนะนำจากทีมงาน
            </p>
          </div>
          <a
            href={LINE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="button button-white"
          >
            ปรึกษาผ่าน LINE
            <MessageCircle size={18} />
          </a>
        </div>
      </section>
    </div>
  );
}
