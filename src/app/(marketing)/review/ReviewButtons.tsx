"use client";

import { useState } from "react";
import { Star, ExternalLink } from "lucide-react";
import { logReviewClick } from "./actions";

interface ReviewButtonsProps {
  requestId: string | null;
  googleUrl: string;
  yelpUrl: string;
}

export function ReviewButtons({ requestId, googleUrl, yelpUrl }: ReviewButtonsProps) {
  const [clicked, setClicked] = useState<string | null>(null);

  async function handleClick(platform: string, url: string) {
    setClicked(platform);
    await logReviewClick(requestId, platform).catch(() => {});
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
      <button
        onClick={() => handleClick("google", googleUrl)}
        disabled={clicked === "google"}
        className="group flex items-center justify-center gap-3 rounded-2xl border-2 border-[#4285F4] bg-white px-8 py-5 text-[#4285F4] font-semibold font-heading text-lg shadow-sm hover:bg-[#4285F4] hover:text-white transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-[#4285F4]/30 disabled:opacity-60"
      >
        <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#4285F4]/10 group-hover:bg-white/20 transition-colors">
          <Star className="h-5 w-5 fill-current" />
        </span>
        Leave us a Google Review
        <ExternalLink className="h-4 w-4 opacity-60" />
      </button>

      <button
        onClick={() => handleClick("yelp", yelpUrl)}
        disabled={clicked === "yelp"}
        className="group flex items-center justify-center gap-3 rounded-2xl border-2 border-[#D32323] bg-white px-8 py-5 text-[#D32323] font-semibold font-heading text-lg shadow-sm hover:bg-[#D32323] hover:text-white transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-[#D32323]/30 disabled:opacity-60"
      >
        <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#D32323]/10 group-hover:bg-white/20 transition-colors">
          <Star className="h-5 w-5 fill-current" />
        </span>
        Leave us a Yelp Review
        <ExternalLink className="h-4 w-4 opacity-60" />
      </button>
    </div>
  );
}
