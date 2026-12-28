/* ================================================================
   Google reviews — manually curated (free, no API / no billing).
   Copy your best reviews from your Google Business Profile into the
   REVIEWS array below. Update whenever you get a great new one.
   ================================================================ */

export type Review = {
  author: string;
  rating: number; // 1–5
  text: string;
  date?: string; // e.g. "2 weeks ago" or "November 2026"
};

/** Overall summary shown in the header — matches your real Google Business Profile. */
export const REVIEWS_SUMMARY = {
  rating: 4.8,
  total: 21,
  // Opens your Google listing + reviews. Swap for your exact "share" link from
  // Google Business Profile if you have it.
  googleUrl: "https://www.google.com/search?q=Digivanta+digital+marketing+Uttam+Nagar+Delhi",
};

export const REVIEWS: Review[] = [
  {
    author: "Kartik Kumar",
    rating: 5,
    date: "a week ago",
    text: "I contacted Digivanta to improve my website's SEO, and honestly, the experience has been good so far. The team understood what needed attention and explained things without making them complicated. I also appreciate that they keep me updated instead of leaving me wondering what's happening. Good communication and a helpful team!",
  },
  {
    author: "Priyanshi Sharma",
    rating: 5,
    date: "2 months ago",
    text: "We had a great experience working with Digivanta for digital marketing and SEO services. Their team understands business needs and focuses on improving website visibility, content quality, and online presence. Communication was smooth throughout.",
  },
  {
    author: "Ashutosh Maurya",
    rating: 4,
    date: "2 months ago",
    text: "We had a really good experience working with Digivanta for our website development and SEO. The team understood what we needed, built the website the way we wanted, and was responsive whenever we had questions or changes.",
  },
];
