"use client";

import { useState } from "react";
import {
  Box,
  Info,
  MessageCircle,
  RotateCcw,
  Scale,
  Ship,
  Truck,
} from "lucide-react";
import { LINE_URL } from "@/app/utils/site";

type ProductType = "ทั่วไป" | "มอก." | "พิเศษ" | "อย.";

type RateSpec = {
  type: ProductType;
  seaVolume: number;
  seaWeight: number;
  roadVolume: number;
  roadWeight: number;
};

const RATE_TABLE: RateSpec[] = [
  { type: "ทั่วไป", seaVolume: 4000, seaWeight: 20, roadVolume: 6000, roadWeight: 30 },
  { type: "มอก.", seaVolume: 4900, seaWeight: 45, roadVolume: 7000, roadWeight: 55 },
  { type: "พิเศษ", seaVolume: 7000, seaWeight: 70, roadVolume: 8300, roadWeight: 75 },
  { type: "อย.", seaVolume: 6000, seaWeight: 45, roadVolume: 8000, roadWeight: 55 },
];

function formatMoney(value: number): string {
  return value.toLocaleString("th-TH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function parsePositive(value: string): number {
  const n = Number.parseFloat(value);
  return Number.isFinite(n) && n > 0 ? n : 0;
}

export default function ShippingCalculator() {
  const [productType, setProductType] = useState<ProductType>("ทั่วไป");
  const [width, setWidth] = useState("");
  const [length, setLength] = useState("");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [quantity, setQuantity] = useState("1");

  const rate = RATE_TABLE.find((item) => item.type === productType) ?? RATE_TABLE[0];

  const w = parsePositive(width);
  const l = parsePositive(length);
  const h = parsePositive(height);
  const kgPerBox = parsePositive(weight);
  const boxes = Math.max(1, Math.floor(parsePositive(quantity) || 1));

  const hasDimensions = w > 0 && l > 0 && h > 0;
  const hasWeight = kgPerBox > 0;
  const hasInput = hasDimensions || hasWeight;

  const totalCbm = hasDimensions ? ((w * l * h) / 1_000_000) * boxes : 0;
  const totalKg = hasWeight ? kgPerBox * boxes : 0;

  const seaByVolume = totalCbm * rate.seaVolume;
  const seaByWeight = totalKg * rate.seaWeight;
  const seaFinal = Math.max(seaByVolume, seaByWeight);
  const seaBasis =
    !hasInput
      ? null
      : seaByVolume >= seaByWeight
        ? "ปริมาตร (คิว)"
        : "น้ำหนัก (กก.)";

  const roadByVolume = totalCbm * rate.roadVolume;
  const roadByWeight = totalKg * rate.roadWeight;
  const roadFinal = Math.max(roadByVolume, roadByWeight);
  const roadBasis =
    !hasInput
      ? null
      : roadByVolume >= roadByWeight
        ? "ปริมาตร (คิว)"
        : "น้ำหนัก (กก.)";

  const handleReset = () => {
    setProductType("ทั่วไป");
    setWidth("");
    setLength("");
    setHeight("");
    setWeight("");
    setQuantity("1");
  };

  return (
    <div id="calculator" className="calc-panel">
      <div className="calc-header">
        <div>
          <span className="eyebrow-tag">SHIPPING CALCULATOR</span>
          <h3>ทดลองคำนวณค่าขนส่งเบื้องต้น</h3>
          <p>
            ระบุประเภทสินค้า ขนาดพัสดุ (ซม.) และ/หรือ น้ำหนัก (กก.)
            ระบบจะคำนวณเทียบทั้งแบบคิวและกิโล โดย{" "}
            <strong>ยึดยอดที่สูงกว่า</strong>
          </p>
        </div>
        <button
          type="button"
          className="calc-reset-btn"
          onClick={handleReset}
        >
          <RotateCcw size={15} />
          ล้างค่า
        </button>
      </div>

      <div className="calc-grid">
        <div className="calc-inputs">
          <div className="calc-field-group">
            <label>ประเภทสินค้า</label>
            <div className="calc-type-pills" role="radiogroup" aria-label="ประเภทสินค้า">
              {RATE_TABLE.map((item) => (
                <button
                  key={item.type}
                  type="button"
                  role="radio"
                  aria-checked={productType === item.type}
                  className={`calc-type-pill ${productType === item.type ? "active" : ""}`}
                  onClick={() => setProductType(item.type)}
                >
                  {item.type}
                </button>
              ))}
            </div>
          </div>

          <div className="calc-field-group">
            <label>
              <Box size={16} />
              ขนาดพัสดุต่อกล่อง (เซนติเมตร)
            </label>
            <div className="calc-dims-row">
              <div className="calc-input-wrap">
                <input
                  type="number"
                  min="0"
                  step="any"
                  inputMode="decimal"
                  aria-label="ความกว้าง (ซม.)"
                  placeholder="กว้าง"
                  value={width}
                  onChange={(e) => setWidth(e.target.value)}
                />
                <span>ซม.</span>
              </div>
              <div className="calc-input-wrap">
                <input
                  type="number"
                  min="0"
                  step="any"
                  inputMode="decimal"
                  aria-label="ความยาว (ซม.)"
                  placeholder="ยาว"
                  value={length}
                  onChange={(e) => setLength(e.target.value)}
                />
                <span>ซม.</span>
              </div>
              <div className="calc-input-wrap">
                <input
                  type="number"
                  min="0"
                  step="any"
                  inputMode="decimal"
                  aria-label="ความสูง (ซม.)"
                  placeholder="สูง"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                />
                <span>ซม.</span>
              </div>
            </div>
          </div>

          <div className="calc-two-col">
            <div className="calc-field-group">
              <label htmlFor="calc-weight">
                <Scale size={16} />
                น้ำหนักต่อกล่อง (กิโลกรัม)
              </label>
              <div className="calc-input-wrap">
                <input
                  id="calc-weight"
                  type="number"
                  min="0"
                  step="any"
                  inputMode="decimal"
                  placeholder="เช่น 12.5"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                />
                <span>กก.</span>
              </div>
            </div>
            <div className="calc-field-group">
              <label htmlFor="calc-qty">จำนวนกล่อง / ชิ้น</label>
              <div className="calc-input-wrap">
                <input
                  id="calc-qty"
                  type="number"
                  min="1"
                  step="1"
                  inputMode="numeric"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                />
                <span>กล่อง</span>
              </div>
            </div>
          </div>

          <div className="calc-summary-strip">
            <div>
              <span>ปริมาตรรวม</span>
              <strong>{totalCbm.toFixed(4)} คิว (CBM)</strong>
            </div>
            <div>
              <span>น้ำหนักรวม</span>
              <strong>{totalKg.toLocaleString("th-TH", { maximumFractionDigits: 2 })} กก.</strong>
            </div>
          </div>
        </div>

        <div className="calc-results">
          <div className="calc-result-card">
            <header>
              <Ship size={22} />
              <div>
                <strong>ขนส่งทางเรือ</strong>
                <small>12–15 วัน · {rate.seaVolume.toLocaleString()} ฿/คิว หรือ {rate.seaWeight} ฿/กก.</small>
              </div>
            </header>
            <div className="calc-result-body">
              <div className="calc-compare-rows">
                <div>
                  <span>คิดตามปริมาตร</span>
                  <span>{formatMoney(seaByVolume)} ฿</span>
                </div>
                <div>
                  <span>คิดตามน้ำหนัก</span>
                  <span>{formatMoney(seaByWeight)} ฿</span>
                </div>
              </div>
              <div className="calc-final-row">
                <div>
                  <span>ค่าขนส่งโดยประมาณ</span>
                  {seaBasis && <small>ยึดเกณฑ์: {seaBasis}</small>}
                </div>
                <strong>{hasInput ? `${formatMoney(seaFinal)} ฿` : "—"}</strong>
              </div>
            </div>
          </div>

          <div className="calc-result-card calc-result-road">
            <header>
              <Truck size={22} />
              <div>
                <strong>ขนส่งทางรถ</strong>
                <small>3–5 วัน · {rate.roadVolume.toLocaleString()} ฿/คิว หรือ {rate.roadWeight} ฿/กก.</small>
              </div>
            </header>
            <div className="calc-result-body">
              <div className="calc-compare-rows">
                <div>
                  <span>คิดตามปริมาตร</span>
                  <span>{formatMoney(roadByVolume)} ฿</span>
                </div>
                <div>
                  <span>คิดตามน้ำหนัก</span>
                  <span>{formatMoney(roadByWeight)} ฿</span>
                </div>
              </div>
              <div className="calc-final-row">
                <div>
                  <span>ค่าขนส่งโดยประมาณ</span>
                  {roadBasis && <small>ยึดเกณฑ์: {roadBasis}</small>}
                </div>
                <strong>{hasInput ? `${formatMoney(roadFinal)} ฿` : "—"}</strong>
              </div>
            </div>
          </div>

          <div className="calc-result-footer">
            <p>
              <Info size={16} />
              <span>
                ยอดนี้เป็นการคำนวณเบื้องต้น หากต้องการยืนยันราคาจริง กรุณาส่งรายละเอียดให้ทีมงาน
              </span>
            </p>
            <a
              href={LINE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-primary button-small"
            >
              <MessageCircle size={17} />
              ส่งข้อมูลขอราคาจริง
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
