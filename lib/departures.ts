import { DepartureRound, TourSummary } from "@/types/tour";
export function eligibleDepartures(tour: Pick<TourSummary, "departures">): DepartureRound[] {
  const date = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Bangkok", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  return (tour.departures ?? []).filter(round => round.status === "open" && round.capacity !== 0 && round.start_date >= date);
}
export function selectedDeparture(tour: TourSummary, id: string): DepartureRound | undefined {
  return eligibleDepartures(tour).find(round => round.id === id);
}
export function roundLabel(round: DepartureRound): string { return round.start_date + " – " + round.end_date + " · ฿" + round.adult_price.toLocaleString("th-TH"); }
