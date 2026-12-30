import type { ComponentType } from "react";

import coopYsa01 from "../assets/coop_ysa_01.png";
import coopYsa02 from "../assets/coop_ysa_02.png";
import froggy01 from "../assets/froggy_01.jpg";
import froggy02 from "../assets/froggy_02.jpg";
import froggy03 from "../assets/froggy_03.jpg";
import games01 from "../assets/games_01.jpg";
import games02 from "../assets/games_02.jpg";
import games03 from "../assets/games_03.jpg";
import kin01 from "../assets/kin_01.jpg";
import kin02 from "../assets/kin_02.jpg";
import kin03 from "../assets/kin_03.jpg";
import mango01 from "../assets/mango_01.png";
import mango02 from "../assets/mango_02.png";
import mango03 from "../assets/mango_03.png";
import selfTracker01 from "../assets/self_tracker_01.jpg";
import selfTracker02 from "../assets/self_tracker_02.jpg";
import selfTracker03 from "../assets/self_tracker_03.jpg";
import snap01 from "../assets/snap_01.jpg";
import snap02 from "../assets/snap_02.jpg";
import snip01 from "../assets/snip_01.jpg";
import snip02 from "../assets/snip_02.jpg";
import solveArena01 from "../assets/solve_arena_01.png";
import solveArena02 from "../assets/solve_arena_02.png";
import FroggyObject from "../components/atoms/objects/FroggyObject";
import GamesObject from "../components/atoms/objects/GamesObject";
import KinObject from "../components/atoms/objects/KinObject";
import MangoObject from "../components/atoms/objects/MangoObject";
import SelfTrackerObject from "../components/atoms/objects/SelfTrackerObject";
import SnapObject from "../components/atoms/objects/SnapObject";
import SnipObject from "../components/atoms/objects/SnipObject";
import SolveArenaObject from "../components/atoms/objects/SolveArenaObject";
import YsatenosObject from "../components/atoms/objects/YsatenosObject";

/**
 * - `screens`: one large picture at a time, with a caption each
 * - `phones`: phone screens side by side, with one caption
 */
export interface Gallery {
  type: "screens" | "phones";
  images: string[];
}

/** The text of each project is in the locale files, under `projects.<id>`. */
export interface Project {
  id: string;
  ShelfItem: ComponentType;
  /** Background behind the pictures. */
  tint: string;
  stack: string[];
  gallery: Gallery;
  /** Left out while the project is on the way. */
  url?: string;
  /** Only for public repositories. */
  code?: string;
  needsAccount?: boolean;
}

export const TOOLS: Project[] = [
  {
    id: "snip",
    ShelfItem: SnipObject,
    tint: "#111111",
    stack: [
      "React 19",
      "TypeScript",
      "Vite",
      "Zustand",
      "WebCodecs",
      "Canvas 2D",
    ],
    gallery: { type: "screens", images: [snip01, snip02] },
    url: "https://snip.melkoh.dev",
    code: "https://github.com/Melkoh02/video-editor",
  },
  {
    id: "snap",
    ShelfItem: SnapObject,
    tint: "#111111",
    stack: [
      "React 19",
      "TypeScript",
      "Vite",
      "Zustand",
      "Canvas 2D",
      "IndexedDB",
    ],
    gallery: { type: "screens", images: [snap01, snap02] },
    url: "https://snap.melkoh.dev",
    code: "https://github.com/Melkoh02/snap",
  },
  {
    id: "games",
    ShelfItem: GamesObject,
    tint: "#1c1022",
    stack: ["HTML", "CSS", "JavaScript", "Web Animations", "Service worker"],
    gallery: { type: "screens", images: [games01, games02, games03] },
    url: "https://games.melkoh.dev",
    code: "https://github.com/Melkoh02/games",
  },
  {
    id: "selfTracker",
    ShelfItem: SelfTrackerObject,
    tint: "#2a6a6d",
    stack: ["React 19", "TypeScript", "MUI", "MobX", "Recharts", "Firebase"],
    gallery: {
      type: "phones",
      images: [selfTracker01, selfTracker02, selfTracker03],
    },
    url: "https://self-tracker-e2b4a.web.app",
    needsAccount: true,
  },
  {
    id: "froggy",
    ShelfItem: FroggyObject,
    tint: "#ffe5a8",
    stack: ["React Native", "Expo", "TypeScript", "SQLite", "Drizzle ORM"],
    gallery: { type: "phones", images: [froggy01, froggy02, froggy03] },
  },
  {
    id: "kin",
    ShelfItem: KinObject,
    tint: "#eadcc4",
    stack: ["React 19", "TypeScript", "Vite", "Supabase", "d3-zoom"],
    gallery: { type: "screens", images: [kin01, kin02, kin03] },
    url: "https://kin.melkoh.dev",
    code: "https://github.com/Melkoh02/kin",
  },
];

export const WORK: Project[] = [
  {
    id: "mango",
    ShelfItem: MangoObject,
    tint: "#cfe3ff",
    stack: ["React Native", "TypeScript", "Redux", "Kotlin", "UIKit"],
    gallery: { type: "phones", images: [mango02, mango01, mango03] },
    url: "https://play.google.com/store/apps/details?id=com.mangopayment.mangoapp",
  },
  {
    id: "solveArena",
    ShelfItem: SolveArenaObject,
    tint: "#15132f",
    stack: [
      "React 19",
      "TypeScript",
      "MUI 7",
      "MobX",
      "Socket.IO",
      "cubing.js",
    ],
    gallery: { type: "screens", images: [solveArena01, solveArena02] },
    url: "https://solvearena.net/",
    code: "https://github.com/Melkoh02/solve-arena",
  },
  {
    id: "coopYsa",
    ShelfItem: YsatenosObject,
    tint: "#d3eadf",
    stack: ["React 19", "TypeScript", "Vite", "Tailwind CSS 4", "i18next"],
    gallery: { type: "screens", images: [coopYsa01, coopYsa02] },
    url: "https://www.xn--ysateos-8za.com/",
    code: "https://github.com/Melkoh02/coop-ysa",
  },
];
