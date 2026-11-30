// Language-independent facts and switches. Copy lives in en.ts and fr.ts.

export const SITE_URL = 'https://guilhem0908.github.io';

export const LANGS = ['en', 'fr'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'en';

export const person = {
  name: 'Guilhem Carmouze',
  first: 'Guilhem',
  last: 'Carmouze',
  monogram: 'GC',
  email: 'l7guilhem@gmail.com',
  github: 'https://github.com/guilhem0908',
  linkedin: 'https://www.linkedin.com/in/guilhem-carmouze/',
};

/**
 * Switches for optional pages. Nothing links to a page whose switch is off.
 */
export const flags = {
  cvPage: true,
};

// ------------------------------------------------------------------ repositories

const GH = 'https://github.com/guilhem0908/';
export const repos = {
  'artifixer-360-pipeline': GH + 'artifixer-360-pipeline',
  nav_3dgs_pano: GH + 'nav_3dgs_pano',
  KachakaNavigation: GH + 'KachakaNavigation',
  'usine40-bis': 'https://github.com/5A-SRI-PGE-USINE4-0-2026/bis',
  'usine40-ihm': 'https://github.com/5A-SRI-PGE-USINE4-0-2026/ihm-orchestrateur',
  'hackathon-drones': GH + 'hackathon-gendarmerie-drones',
  'Path-Planning-Studio': GH + 'Path-Planning-Studio',
  TLSe_Racing_Driverless: GH + 'TLSe_Racing_Driverless',
  PFR: GH + 'PFR',
  PFR2: 'https://github.com/waliwassim/PFR2',
} as const;
export type RepoKey = keyof typeof repos;

export const external = {
  aistReport: repos['artifixer-360-pipeline'] + '/blob/main/docs/assets/readme/Rapport_de_stage_2026_CARMOUZE_Guilhem.pdf',
  hackathonDemo: 'https://drone-planning.vercel.app',
  pathPlanningDemo: 'https://path-planning-475644098248.us-west1.run.app/',
};

// ------------------------------------------------------------------- case studies

export const CASE_SLUGS = [
  'aist-360-navigation',
  'usine-4-0',
  'hackathon-gendarmerie-drones',
  'tlse-racing-driverless',
  'projet-fil-rouge',
] as const;
export type CaseSlug = (typeof CASE_SLUGS)[number];
export type RoomId = 'aist' | 'tlse' | 'pfr' | 'usine';

/**
 * One entry per case study, in reading order.
 * room is optional: projects without a dedicated room in the 3D world still appear in the Work index and case study pages.
 */
export const caseStudies: Record<CaseSlug, { ready: boolean; room?: RoomId; code: RepoKey[]; report?: string; demo?: string }> = {
  'aist-360-navigation': {
    ready: true,
    room: 'aist',
    code: ['artifixer-360-pipeline', 'nav_3dgs_pano', 'KachakaNavigation'],
    report: external.aistReport,
  },
  'usine-4-0': {
    ready: true,
    room: 'usine',
    code: ['usine40-bis', 'usine40-ihm'],
  },
  'hackathon-gendarmerie-drones': {
    ready: true,
    code: ['hackathon-drones'],
    demo: external.hackathonDemo,
  },
  'tlse-racing-driverless': {
    ready: true,
    room: 'tlse',
    code: ['Path-Planning-Studio', 'TLSe_Racing_Driverless'],
    demo: external.pathPlanningDemo,
  },
  'projet-fil-rouge': {
    ready: true,
    room: 'pfr',
    code: ['PFR2', 'PFR'],
  },
};

export const slugOfRoom = (room: RoomId): CaseSlug => CASE_SLUGS.find((s) => caseStudies[s].room === room)!;

// -------------------------------------------------------------------------- media

export interface ImageAsset { kind: 'image'; src: string; w: number; h: number; paper?: boolean }
export interface VideoAsset { kind: 'video'; mp4: string; webm?: string; poster: string; w: number; h: number }
export type Asset = ImageAsset | VideoAsset;

const img = (src: string, w: number, h: number, paper = false): ImageAsset => ({ kind: 'image', src: `/media/${src}`, w, h, paper });
const vid = (name: string, w: number, h: number, webm = true): VideoAsset => ({
  kind: 'video', mp4: `/media/${name}.mp4`, webm: webm ? `/media/${name}.webm` : undefined, poster: `/media/${name}.jpg`, w, h,
});

/** Every file under public/media that a page may show. paper: a light figure that needs a frame. */
export const media = {
  poster: img('poster.jpg', 1440, 900),
  og: img('og.jpg', 1200, 630),
  ogFr: img('og-fr.jpg', 1200, 630),
  panoRaw: img('pano-raw.jpg', 1024, 468),
  panoRepaired: img('pano-repaired.jpg', 1024, 468),
  aistOutput: img('aist-erp-025.jpg', 1024, 512),
  aistRigCoverage: img('aist-rig-coverage.webp', 1640, 562, true),
  aistDistill: img('aist-distill-compare.jpg', 928, 466),
  usineIhm: img('usine-ihm.webp', 1440, 900),
  usineCelluleJ1: img('usine-cellule-j1.webp', 1440, 900),
  hackathonOps: img('hackathon-ops.webp', 1440, 900),
  hackathonHome: img('hackathon-home.webp', 1440, 900),
  pfrBall: vid('pfr-ball', 640, 480, false),
  pfrHmi: vid('pfr-hmi', 432, 768, false),
  pfrRobot: img('pfr-robot.webp', 1197, 586),
  tlseStudio: img('tlse-studio.webp', 1440, 900),
  tlseClosedLoop: vid('tlse-closed-loop', 960, 380),
  tlseLaps: img('tlse-laps.webp', 1400, 960),
  pfrPad: vid('pfr-pad', 432, 768, false),
  pfrVoice: vid('pfr-voice', 432, 768, false),
  pfrContact: img('pfr-contact.webp', 1584, 1344),
  pfrPipeline: img('pfr-pipeline.webp', 1876, 1372),
} as const;
export type MediaKey = keyof typeof media;

/** The share image of a language: the home page captured with the line written in that language. */
export const ogImage = (lang: Lang): ImageAsset => (lang === 'fr' ? media.ogFr : media.og);

// ------------------------------------------------------------------ side projects (disabled)

export interface SideProject {
  name: string;
  published: boolean;
  repo?: RepoKey;
  visual?: MediaKey;
  stack: string[];
  card?: boolean;
}

export const sideProjects: SideProject[] = [];
export const publishedSide: (SideProject & { repo: RepoKey; visual: MediaKey })[] = [];
