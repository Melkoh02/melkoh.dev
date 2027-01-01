import type { ComponentType } from "react";

import coopYsa01 from "../assets/coop_ysa_01.webp";
import coopYsa02 from "../assets/coop_ysa_02.webp";
import froggy01 from "../assets/froggy_01.jpg";
import froggy02 from "../assets/froggy_02.jpg";
import froggy03 from "../assets/froggy_03.jpg";
import games01 from "../assets/games_01.jpg";
import games02 from "../assets/games_02.jpg";
import games03 from "../assets/games_03.jpg";
import kin01 from "../assets/kin_01.jpg";
import kin02 from "../assets/kin_02.jpg";
import kin03 from "../assets/kin_03.jpg";
import mango01 from "../assets/mango_01.webp";
import mango02 from "../assets/mango_02.webp";
import mango03 from "../assets/mango_03.webp";
import selfTracker01 from "../assets/self_tracker_01.jpg";
import selfTracker02 from "../assets/self_tracker_02.jpg";
import selfTracker03 from "../assets/self_tracker_03.jpg";
import skip01 from "../assets/skip_01.jpg";
import skip02 from "../assets/skip_02.jpg";
import skip03 from "../assets/skip_03.jpg";
import snap01 from "../assets/snap_01.jpg";
import snap02 from "../assets/snap_02.jpg";
import snip01 from "../assets/snip_01.jpg";
import snip02 from "../assets/snip_02.jpg";
import solveArena01 from "../assets/solve_arena_01.webp";
import solveArena02 from "../assets/solve_arena_02.webp";
import step01 from "../assets/step_01.jpg";
import step02 from "../assets/step_02.jpg";
import step03 from "../assets/step_03.jpg";
import swap01 from "../assets/swap_01.jpg";
import swap02 from "../assets/swap_02.jpg";
import swap03 from "../assets/swap_03.jpg";
import FroggyObject from "../components/atoms/objects/FroggyObject";
import GamesObject from "../components/atoms/objects/GamesObject";
import KinObject from "../components/atoms/objects/KinObject";
import MangoObject from "../components/atoms/objects/MangoObject";
import SelfTrackerObject from "../components/atoms/objects/SelfTrackerObject";
import SkipObject from "../components/atoms/objects/SkipObject";
import SnapObject from "../components/atoms/objects/SnapObject";
import SnipObject from "../components/atoms/objects/SnipObject";
import SolveArenaObject from "../components/atoms/objects/SolveArenaObject";
import StepObject from "../components/atoms/objects/StepObject";
import SwapObject from "../components/atoms/objects/SwapObject";
import YsatenosObject from "../components/atoms/objects/YsatenosObject";

/** The size is needed up front, to hold the place while the picture loads. */
export interface Picture {
  src: string;
  width: number;
  height: number;
}

const size =
  (width: number, height: number) =>
  (src: string): Picture => ({ src, width, height });
const wide = size(1280, 800);
const phone = size(412, 892);
const mangoPhone = size(369, 800);

/**
 * - `screens`: one large picture at a time, with a caption each
 * - `phones`: phone screens side by side, with one caption
 */
export interface Gallery {
  type: "screens" | "phones";
  images: Picture[];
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
  /** Keeps the project here without showing it on the site. */
  isHidden?: boolean;
}

const isShown = ({ isHidden }: Project) => !isHidden;

const ALL_TOOLS: Project[] = [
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
    gallery: { type: "screens", images: [snip01, snip02].map(wide) },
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
    gallery: { type: "screens", images: [snap01, snap02].map(wide) },
    url: "https://snap.melkoh.dev",
    code: "https://github.com/Melkoh02/snap",
  },
  {
    id: "swap",
    ShelfItem: SwapObject,
    tint: "#111111",
    stack: [
      "React 19",
      "TypeScript",
      "Vite",
      "Zustand",
      "WebAssembly",
      "WebCodecs",
    ],
    gallery: { type: "screens", images: [swap01, swap02, swap03].map(wide) },
    url: "https://swap.melkoh.dev",
    code: "https://github.com/Melkoh02/swap",
  },
  {
    id: "step",
    ShelfItem: StepObject,
    tint: "#111111",
    stack: [
      "React 19",
      "TypeScript",
      "Vite",
      "Zustand",
      "IndexedDB",
      "Firebase",
    ],
    gallery: { type: "screens", images: [step01, step02, step03].map(wide) },
    url: "https://step.melkoh.dev",
    code: "https://github.com/Melkoh02/step",
  },
  {
    id: "skip",
    ShelfItem: SkipObject,
    tint: "#111111",
    stack: [
      "React 19",
      "TypeScript",
      "Vite",
      "Zustand",
      "cubing.js",
      "IndexedDB",
      "Firebase",
    ],
    gallery: { type: "screens", images: [skip01, skip02, skip03].map(wide) },
    url: "https://skip.melkoh.dev",
    code: "https://github.com/Melkoh02/skip",
  },
  {
    id: "games",
    ShelfItem: GamesObject,
    tint: "#1c1022",
    stack: ["HTML", "CSS", "JavaScript", "Web Animations", "Service worker"],
    gallery: { type: "screens", images: [games01, games02, games03].map(wide) },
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
      images: [selfTracker01, selfTracker02, selfTracker03].map(phone),
    },
    url: "https://selftrack.melkoh.dev",
    needsAccount: true,
  },
  {
    id: "froggy",
    ShelfItem: FroggyObject,
    tint: "#ffe5a8",
    stack: [
      "React Native",
      "Expo",
      "TypeScript",
      "SQLite",
      "Drizzle ORM",
      "Firebase",
    ],
    gallery: {
      type: "phones",
      images: [froggy01, froggy02, froggy03].map(phone),
    },
    url: "https://froggy.melkoh.dev",
    needsAccount: true,
  },
  {
    id: "kin",
    ShelfItem: KinObject,
    tint: "#eadcc4",
    stack: ["React 19", "TypeScript", "Vite", "Supabase", "d3-zoom"],
    gallery: { type: "screens", images: [kin01, kin02, kin03].map(wide) },
    url: "https://kin.melkoh.dev",
    code: "https://github.com/Melkoh02/kin",
  },
];

const ALL_WORK: Project[] = [
  {
    id: "mango",
    ShelfItem: MangoObject,
    tint: "#cfe3ff",
    stack: ["React Native", "TypeScript", "Redux", "Kotlin", "UIKit"],
    gallery: {
      type: "phones",
      images: [mango02, mango01, mango03].map(mangoPhone),
    },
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
    gallery: {
      type: "screens",
      images: [size(1220, 1011)(solveArena01), size(533, 898)(solveArena02)],
    },
    url: "https://solvearena.net/",
    code: "https://github.com/Melkoh02/solve-arena",
    isHidden: true,
  },
  {
    id: "coopYsa",
    ShelfItem: YsatenosObject,
    tint: "#d3eadf",
    stack: ["React 19", "TypeScript", "Vite", "Tailwind CSS 4", "i18next"],
    gallery: {
      type: "screens",
      images: [size(1512, 867)(coopYsa01), size(428, 795)(coopYsa02)],
    },
    url: "https://www.xn--ysateos-8za.com/",
    code: "https://github.com/Melkoh02/coop-ysa",
  },
];

export const TOOLS = ALL_TOOLS.filter(isShown);
export const WORK = ALL_WORK.filter(isShown);
