export const BLENDER_PROFILE = {
  handle: "@skdev29",
  instagramUrl: "https://www.instagram.com/skdev29/",
  software: "Blender 3D • Learning Log",
};

/**
 * Add your Blender renders in either of two ways:
 * 1. Drop image/video files (.webp, .png, .jpg, .mp4, .webm) into `src/data/blender/`
 *    and optionally attach metadata + Instagram links in `blenderFileMeta` keyed by filename.
 * 2. Or add objects directly to `manualBlenderArts` below (great for hosted media or custom ordering).
 *
 * Supported item fields:
 * - id: string
 * - title: string
 * - type: "image" | "video"
 * - src: imported file or media URL
 * - poster?: string (optional thumbnail for video cards)
 * - engine?: string (e.g. "Cycles" | "Eevee")
 * - category?: string (e.g. "Environment", "Product Render", "Animation")
 * - year?: string
 * - instagramUrl?: string (shows direct "View on Instagram" link when provided)
 */
export const blenderFileMeta = {
  "desk_setup.png0001-0766.mp4": {
    id: "desk-setup",
    title: "My Desk Setup — 3D Render",
    type: "video",
    engine: "Blender • 766 Frames",
    category: "Learning Post",
    date: "Dec 9, 2026",
    description:
      "Practicing 3D modeling by recreating my own ASUS TUF desk setup in Blender — experimenting with hard-surface shapes, RGB keyboard lighting, screen textures, and basic camera animation while learning.",
    learnings: [
      "Hard-Surface Modeling",
      "Screen UV Texturing",
      "Lighting & Materials",
      "Camera Animation",
    ],
  },
};

export const manualBlenderArts = [
  // Example external/custom entry:
  // {
  //   id: "sample-render",
  //   title: "Sculpt & Lighting Study",
  //   type: "image",
  //   src: "/images/renders/sample.webp",
  //   engine: "Cycles",
  //   category: "3D Art",
  //   year: "2026",
  //   instagramUrl: "https://www.instagram.com/p/YOUR_POST_ID/",
  // },
];

const globAssets = import.meta.glob(
  "./blender/*.{webp,png,jpg,jpeg,gif,mp4,webm,mov}",
  { eager: true }
);

const VIDEO_EXTS = /\.(mp4|webm|mov)$/i;

const formatFilenameTitle = (filename) =>
  filename
    .replace(/\.[^/.]+$/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (ch) => ch.toUpperCase())
    .trim();

export function getBlenderArts() {
  const discovered = Object.entries(globAssets).map(([filePath, mod], idx) => {
    const filename = filePath.split("/").pop() || `render-${idx + 1}`;
    const meta = blenderFileMeta[filename] || {};
    const inferredType = VIDEO_EXTS.test(filename) ? "video" : "image";

    return {
      id: meta.id || filename.replace(/\.[^/.]+$/, "").toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      title: meta.title || formatFilenameTitle(filename),
      type: meta.type || inferredType,
      src: mod.default,
      poster: meta.poster || "",
      engine: meta.engine || "Blender 3D",
      category: meta.category || (inferredType === "video" ? "Render Animation" : "3D Render"),
      date: meta.date || meta.year || "",
      year: meta.year || "",
      description: meta.description || "",
      learnings: Array.isArray(meta.learnings) ? meta.learnings : [],
      instagramUrl: meta.instagramUrl || "",
    };
  });

  return [...manualBlenderArts, ...discovered];
}
