// English CV. Must fit strictly on one A4 page (verified via python tools/cv_pdf.py --png).
// No phone number or home address on this public web CV.

import { external, repos } from '../site';
import type { CvContent } from './types';

const en: CvContent = {
  lang: 'en',

  meta: {
    title: 'CV — Robotics, 3D Vision & AI | Guilhem Carmouze',
    description:
      'One-page CV of Guilhem Carmouze, final-year robotics engineering student in Toulouse: AIST Japan (3D Gaussian Splatting, ROS 2, SVLR), PGE Usine 4.0, TLSe Racing, Gendarmerie Drone Hackathon.',
  },

  ui: {
    sheetLabel: 'Curriculum vitae of Guilhem Carmouze',
    download: 'Download PDF',
    print: 'Print',
    pageNote: 'One A4 page.',
    pdfWord: 'PDF',
    sizeUnit: 'KB',
    code: 'Code',
  },

  header: {
    title: 'Robotics, 3D Vision & Autonomous Systems (5th-year Eng.)',
    location: 'Toulouse, France',
    seeking: {
      tag: 'Seeking',
      text: '20–24 week end-of-studies internship from March 2027, Toulouse.',
      fields: 'Robotics, 3D vision, AI, autonomous systems.',
    },
  },

  headings: {
    education: 'Education',
    research: 'Research Experience',
    projects: 'Engineering Projects',
    skills: 'Skills',
    languages: 'Languages',
    other: 'Other Experience',
  },

  education: [
    {
      title: 'Diplôme d’ingénieur — Robotic & Interactive Systems (SRI)',
      when: '2024 – June 2027',
      org: 'UPSSITECH, University of Toulouse (Master’s, CTI/EUR-ACE), LAAS-CNRS & IRIT.',
    },
    {
      title: 'Integrated Preparatory Cycle (CUPGE)',
      when: '2022 – 2024',
      org: 'UPSSITECH, University of Toulouse — Maths, Physics, Computer Science.',
    },
  ],

  research: [
    {
      title: 'Computer Vision Research Intern',
      when: 'April – August 2026',
      org: 'AIRC — Computer Vision Research Team, AIST, Tsukuba, Japan (English).',
      bullets: [
        'ArtiFixer-360: 14-view 3DGS-to-360° video diffusion pipeline on ABCI HPC (4 GPU, PBS/Singularity); -27% depth MAE (0.0340 to 0.0247), 119 tests.',
        'Simulation & ROS 2: DISCOVERSE/MuJoCo 360° (A*, 4K panoramas) and 4-node ROS 2 Humble Kachaka interface (20 Hz watchdog, gRPC).',
        'SVLR benchmarks (CNRS-AIST JRL): visual block manipulation and object recognition on a real Franka Panda arm.',
      ],
      links: [
        { label: 'artifixer-360-pipeline', href: repos['artifixer-360-pipeline'] },
        { label: 'nav_3dgs_pano', href: repos.nav_3dgs_pano },
        { label: 'KachakaNavigation', href: repos.KachakaNavigation },
      ],
    },
  ],

  projects: [
    {
      title: 'PGE Usine 4.0 — Salle 315 MFJA Collaborative Cell',
      when: '2026 – 2027',
      tag: 'In progress',
      bullets: [
        'ROS 2 Jazzy / Gazebo Harmonic digital twin: PlanSys2 (PDDL) L1 orchestrator and ISO/TS 15066 collaborative safety.',
        'Control of Yaskawa HC10, Stäubli TX2-60L, TIAGo, Montrac; ZED 2 perception (OpenCV) and React/TS HMI (ws://:9090).',
      ],
      links: [
        { label: '5A-SRI-PGE-USINE4-0-2026/bis', href: repos['usine40-bis'] },
        { label: 'ihm-orchestrateur', href: repos['usine40-ihm'] },
      ],
    },
    {
      title: 'TLSe Racing — Formula Student Driverless',
      when: '2025 – 2026',
      bullets: [
        'Path Planning Studio (React, Three.js / R3F, Cloud Run): 3D simulator with RRT*, QP, Laplacian, hybrid RRT* + QP & G-G telemetry.',
        '2D Pygame closed-loop simulator (FOV sensor, CSV tracks), PyTorch cone detection and ROS / Python / C++ modules.',
      ],
      links: [
        { label: 'Path-Planning-Studio', href: repos['Path-Planning-Studio'] },
        { label: 'Live Demo', href: external.pathPlanningDemo },
        { label: 'TLSe_Racing_Driverless', href: repos.TLSe_Racing_Driverless },
      ],
    },
    {
      title: 'Hackathon Gendarmerie nationale — Division Drone',
      when: '2026',
      bullets: [
        '1st place inter-schools (ahead of INSA, ENSEEIHT, ENAC): multi-drone planning and coordination (React 19, TS, Leaflet, IGN).',
      ],
      links: [{ label: 'hackathon-gendarmerie-drones', href: repos['hackathon-drones'] }],
    },
    {
      title: 'Projet Fil Rouge — Autonomous Mobile Robot',
      when: '2024 – 2025',
      bullets: [
        'Web Bluetooth SPA HMI, Raspberry Pi MJPEG stream, visual ball-centring and voice sequencing (team of 6, PFR2).',
        'Pure C11 colour-ball detector (no OpenCV): RGB thresholding and connected components (PFR).',
      ],
      links: [
        { label: 'PFR2', href: repos.PFR2 },
        { label: 'PFR', href: repos.PFR },
      ],
    },
  ],

  skills: [
    { group: 'Robotics & Simulation', items: 'ROS 2 (Jazzy, Humble), Gazebo Harmonic, MuJoCo, DISCOVERSE, PlanSys2 / PDDL, ros2_control, ISO/TS 15066, A*, RRT*, QP' },
    { group: '3D Vision & AI', items: '3D Gaussian Splatting (3DGRUT, Splatfacto), COLMAP, Video Diffusion (ArtiFixer), PyTorch, OpenCV, ZED 2 (RGB-D), Equirectangular Geometry' },
    { group: 'Languages & Web', items: 'Python, C, C++, TypeScript, JavaScript, React, Three.js, Leaflet, WebSocket, Web Bluetooth' },
    { group: 'Tooling & HPC', items: 'Docker, Singularity, HPC (PBS / ABCI), Git, Linux, pytest, Google Cloud Run' },
  ],

  languages: [
    { name: 'French', level: 'native' },
    { name: 'English', level: 'professional (4-month internship in Japan)' },
    { name: 'Spanish', level: 'basic' },
  ],

  other: [
    {
      title: 'Administrative assistant',
      when: '2022 – 2024',
      org: 'ALTINET, Tarbes',
    },
  ],
};

export default en;
