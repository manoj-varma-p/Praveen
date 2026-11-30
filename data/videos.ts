export interface VideoItem {
  id: string;
  title: string;
  category: 'Reel' | 'Promo' | 'Motion Graphics' | 'Social Creative';
  description?: string;
  tools?: string[];
}

export const videoCategories = [
  'All',
  'Reel',
  'Promo',
  'Motion Graphics',
  'Social Creative',
] as const;

export type VideoCategory = (typeof videoCategories)[number];

export const videos: VideoItem[] = [
  {
    id: "p1kGKgsJXzo",
    title: "Romanchakam Lyrical Song",
    category: "Motion Graphics",
    description: "Lyrical video edit featuring kinetic typography, visual pacing, and motion design.",
    tools: ["Premiere Pro", "After Effects"],
  },
  {
    id: "6fDNaxZxtdU",
    title: "Romanchakam Lyrical Song",
    category: "Motion Graphics",
    description: "Lyrical video edit featuring kinetic typography, visual pacing, and motion design.",
    tools: ["Premiere Pro", "After Effects"],
  },
  {
    id: "QVIfgRP-BUE",
    title: "Romanchakam Lyrical Song",
    category: "Motion Graphics",
    description: "Lyrical video edit featuring kinetic typography, visual pacing, and motion design.",
    tools: ["Premiere Pro", "After Effects"],
  },
];
