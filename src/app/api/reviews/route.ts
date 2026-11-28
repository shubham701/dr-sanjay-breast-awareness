import { NextResponse } from "next/server";
import { TESTIMONIALS } from "@/data/testimonials";

export interface PublicReview {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
  source: string;
  requiresConsentVerification?: boolean;
}

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

interface GooglePlaceReview {
  author_name?: string;
  rating?: number;
  text?: string;
  relative_time_description?: string;
  time?: number;
}

async function fetchGooglePositiveReviews(): Promise<{
  reviews: PublicReview[];
  placeRating?: number;
  totalRatings?: number;
} | null> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;

  if (!apiKey || !placeId) {
    return null;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 4000);

  try {
    const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${encodeURIComponent(
      placeId
    )}&fields=name,rating,user_ratings_total,reviews&reviews_sort=most_relevant&key=${encodeURIComponent(
      apiKey
    )}`;

    const res = await fetch(url, {
      signal: controller.signal,
      cache: "no-store",
    });

    if (!res.ok) return null;
    const data = await res.json();
    if (data.status !== "OK" || !data.result?.reviews) return null;

    const positive: PublicReview[] = (
      data.result.reviews as GooglePlaceReview[]
    )
      .filter((r) => (r.rating ?? 0) >= 4 && Boolean(r.text?.trim()))
      .sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0) || (b.time ?? 0) - (a.time ?? 0))
      .map((r, idx) => ({
        id: `google-${r.time ?? idx}`,
        name: r.author_name || "Verified Patient",
        role: r.relative_time_description
          ? `Google Review • ${r.relative_time_description}`
          : "Google Review",
        quote: r.text!.trim(),
        rating: r.rating!,
        source: "Google Reviews (Live)",
        requiresConsentVerification: false,
      }));

    if (positive.length === 0) return null;

    return {
      reviews: positive,
      placeRating: data.result.rating,
      totalRatings: data.result.user_ratings_total,
    };
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

export async function GET() {
  const liveGoogle = await fetchGooglePositiveReviews();

  if (liveGoogle) {
    return NextResponse.json(
      {
        source: "online-live",
        provider: "Google Reviews",
        placeRating: liveGoogle.placeRating,
        totalRatings: liveGoogle.totalRatings,
        reviews: liveGoogle.reviews,
      },
      {
        status: 200,
        headers: { "Cache-Control": "no-store" },
      }
    );
  }

  const positiveOffline: PublicReview[] = shuffleArray(
    TESTIMONIALS.filter((t) => t.rating >= 3)
  );

  return NextResponse.json(
    {
      source: "offline-shuffled",
      provider: "Clinic Records (Shuffled Rotation)",
      reviews: positiveOffline,
    },
    {
      status: 200,
      headers: { "Cache-Control": "no-store" },
    }
  );
}
