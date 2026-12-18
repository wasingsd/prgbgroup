export interface DepartureRound { id: string; start_date: string; end_date: string; adult_price: number; original_price?: number | null; child_price?: number | null; single_supp_price?: number | null; capacity: number | null; status: 'draft' | 'open' | 'closed' | 'cancelled'; remark?: string; }
export interface TourFilters { countries: string[]; cities: string[]; categories: string[]; trip_types: string[]; }
export interface CatalogQuery { keyword: string; country: string; city: string; tripType: string; dateFrom: string; dateTo: string; }
export interface TourSummary {
  id: string;
  tour_code: string | null;
  title: string;
  summary: string | null;
  country: string | null;
  main_city: string | null;
  secondary_city: string | null;
  trip_type: string;
  category: string | null;
  categories?: string[];
  filter_cities?: string[];
  departures?: DepartureRound[];
  selected_departure_id?: string;
  tags: string[];
  is_featured: boolean;
  display_order: number;
  duration_days: number;
  duration_nights: number;
  start_date: string | null;
  end_date: string | null;
  airline: string | null;
  flight_route: string | null;
  outbound_flight: string | null;
  return_flight: string | null;
  hotel_level: string | null;
  price_per_person: number | null;
  original_price_per_person: number | null;
  discount_amount: number | null;
  cover_image_url: string | null;
  highlight_text: string | null;
  badge_text: string | null;
  detail_url: string;
  brochure_url: string;
  pdf_download_url: string;
  api_detail_url: string;
  published_at?: string | null;
}

export interface Activity {
  time?: string;
  title: string;
  description?: string;
  location?: string;
}

export interface ItineraryDay {
  day_number: number;
  day_title: string;
  city?: string;
  hotel_name?: string;
  meals?: {
    breakfast?: boolean;
    lunch?: boolean;
    dinner?: boolean;
  };
  activities?: Activity[];
  images?: string[];
}

export interface TourDetail extends TourSummary {
  deposit_amount?: number;
  remaining_amount?: number;
  theme?: string;
  tip_rate_info?: string;
  terms_booking?: string;
  terms_cancellation?: string;
  terms_crucial_warnings?: string;
  terms_shopping_stops?: string;
  insurance_info?: string;
  company_payment_info?: string;
  inclusions?: string[];
  exclusions?: string[];
  itinerary?: ItineraryDay[];
  departure_periods?: DepartureRound[];
  flights?: {
    airline?: string;
    route?: string;
    outbound?: { flight_no?: string; time?: string };
    return?: { flight_no?: string; time?: string };
    details?: string;
  };
  hotels?: Array<{
    id?: string;
    night_text?: string;
    hotel_name?: string;
    hotel_level?: string;
    room_type?: string;
    area?: string;
    image_url?: string;
    note?: string;
  }>;
}

export interface TourApiResponse {
  success: boolean;
  count: number;
  booking_webhook_url?: string;
  tours: TourSummary[];
  filters: TourFilters;
}

export interface BookingPayload {
  customer: {
    name: string;
    phone: string;
    email?: string;
    line_id?: string;
  };
  tour_request: {
    source_tour_plan_id?: string;
    source_departure_id?: string | null;
    destination: string;
    traveler_count: number;
    budget_per_person: number;
    start_date?: string;
    end_date?: string;
    note?: string;
  };
}
