/** Reject redirect/HTML responses rather than ever opening the admin preview. */
export async function fetchBrochurePdf(url: string, signal?: AbortSignal): Promise<Blob> {
  const response = await fetch(url, {
    headers: { Accept: "application/pdf" }, redirect: "error", signal,
  });
  if (!response.ok || !response.headers.get("content-type")?.toLowerCase().startsWith("application/pdf")) {
    throw new Error("ไม่สามารถสร้างไฟล์ PDF ได้ กรุณาลองอีกครั้ง");
  }
  const blob = await response.blob();
  if (await blob.slice(0, 5).text() !== "%PDF-") {
    throw new Error("ไฟล์โบรชัวร์ไม่สมบูรณ์ กรุณาลองอีกครั้ง");
  }
  return blob;
}
