export type Article = {
  h: string;
  d: string | null;
  l: string;
  i: string | null;
};

export type OutletData = {
  all: Article[];
  img: Article[];
  noImg: Article[];
  descImg: Article[];
  descNoImg: Article[];
  noDesc: Article[];
};

export type NewsData = {
  [outlet: string]: OutletData;
};

export const outlets = ["NYT", "CNN", "TOI", "Guardian", "AlJazeera", "BBC", "NBC"] as const;
export type Outlet = typeof outlets[number];

export const outletLabels: Record<Outlet, string> = {
  NYT: "New York Times",
  CNN: "CNN",
  TOI: "Times of India",
  Guardian: "The Guardian",
  AlJazeera: "Al Jazeera",
  BBC: "BBC News",
  NBC: "NBC News",
};

export const outletColors: Record<Outlet, string> = {
  NYT: "text-secondary",
  CNN: "text-red-400",
  TOI: "text-orange-400",
  Guardian: "text-blue-400",
  AlJazeera: "text-yellow-400",
  BBC: "text-red-300",
  NBC: "text-purple-400",
};

// Clean headline: strip photo credit prefixes and other noise
export function cleanHeadline(h: string): string {
  // Remove patterns like "PhotoCredit - - - - - - " at start
  let cleaned = h
    .replace(/^[^•\w]*•\s*[-\w\s]+\s*-\s*[-\d:]+\s*-+\s*/g, "") // video/gallery prefixes
    .replace(/^[A-Za-z\s/,.'&]+\s{2,}/g, "") // photo credit lines (2+ spaces after)
    .replace(/\s*\d+\s*min\s*read\s*/gi, "") // "7 min read"
    .replace(/Getty Images|Reuters|AP|AFP|CNN|BBC|Pool|NASA/g, "")
    .trim();
  return cleaned || h;
}
