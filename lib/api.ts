import { TourApiResponse, TourDetail, TourSummary, BookingPayload, TourFilters } from "@/types/tour";
const API_BASE = process.env.NEXT_PUBLIC_TOUR_API_BASE || "https://tour-desing.vercel.app";
export interface TourQuery { country?: string; city?: string; category?: string; trip_type?: string; date_from?: string; date_to?: string; featured?: boolean; search?: string; limit?: number; }
export function buildToursUrl(params: TourQuery = {}): string {
  const url = new URL("/api/public/tours", API_BASE);
  for (const [key, value] of Object.entries(params)) if (value !== undefined && value !== "" && value !== false) url.searchParams.set(key, String(value));
  return url.toString();
}
async function fetchCatalog(params: TourQuery): Promise<TourApiResponse> {
  const res = await fetch(buildToursUrl(params), { headers: { Accept: "application/json" } });
  if (!res.ok) throw new Error("ไม่สามารถโหลดโปรแกรมทัวร์ได้ (HTTP " + res.status + ")");
  const data = await res.json();
  if (!data.success || !Array.isArray(data.tours)) throw new Error("ข้อมูลโปรแกรมทัวร์ไม่ถูกต้อง");
  return data;
}
export async function getTours(params: TourQuery = {}): Promise<TourSummary[]> { return (await fetchCatalog(params)).tours; }
export async function getTourFilters(): Promise<TourFilters> {
  const { filters } = await fetchCatalog({ limit: 1 });
  if (!filters || ![filters.countries, filters.cities, filters.categories, filters.trip_types].every(x => Array.isArray(x) && x.every(v => typeof v === "string"))) throw new Error("ไม่สามารถโหลดตัวกรองโปรแกรมทัวร์ได้");
  return filters;
}
export async function getTourById(id: string): Promise<TourDetail | null> {
  const res = await fetch(API_BASE + "/api/public/tours/" + encodeURIComponent(id), { headers: { Accept: "application/json" } });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error("ไม่สามารถโหลดรายละเอียดทัวร์ได้");
  const data = await res.json();
  if (!data.success || !data.tour) throw new Error("ข้อมูลรายละเอียดทัวร์ไม่ถูกต้อง");
  return data.tour;
}
export async function submitBooking(payload: BookingPayload): Promise<{success: boolean; message: string}> {
  try {
    const res = await fetch(API_BASE + "/api/webhooks/website-booking", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    const data = await res.json();
    if (!res.ok || data.success === false) throw new Error(data.message || data.error || "ส่งข้อมูลไม่สำเร็จ กรุณาลองอีกครั้ง");
    return { success: true, message: data.message || "ส่งข้อมูลสำเร็จ เจ้าหน้าที่จะติดต่อกลับ" };
  } catch (error) { return { success: false, message: error instanceof Error ? error.message : "ส่งข้อมูลไม่สำเร็จ กรุณาลองอีกครั้ง" }; }
}
