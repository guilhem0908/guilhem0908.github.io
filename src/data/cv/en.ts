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
      org: 'UPSSITECH, University of Toulouse (Master’s level, CTI/EUR-ACE), taught with LAAS-CNRS & IRIT researchers.',
    },
    {
      title: 'Integrated Preparatory Cycle (CUPGE)',
      when: '2022 – 2024',
      org: 'UPSSITECH, University of Toulouse — Mathematics, Physics, Computer Science.',
    },
  ],

  research: [
    {
      title: 'Computer Vision Research Intern',
      when: 'April – August 2026',
      org: 'AIRC — Computer Vision Research Team, AIST, Tsukuba, Japan (in English, 29-page report).',
      bullets: [
        'ArtiFixer-360: pinhole video to 360° pipeline (COLMAP, 3DGRUT, world-locked 14-view 110° rig, depth/occlusion sync on 14B video diffusion, geometry-locked distillation) on ABCI 4-GPU HPC (PBS/Singularity); +23,602 lines, 119 tests.',
        'Lowered cross-view depth-overlap MAE by 27% before distillation (0.0340 to 0.0247) and temporal warp MAE from 0.037 to 0.020 (117-frame reference run); 154-frame gate diagnostics guided a geometry-first redesign.',
        'Simulation & ROS 2: DISCOVERSE/MuJoCo 5 cm occupancy, A* & 4096×2048 panoramas (nav_3dgs_pano); 4-node ROS 2 Humble Kachaka interface with 20 Hz dead-man timer & gRPC wrapper (inference decoupled on main).',
        'SVLR (CNRS-AIST JRL): contributed to experimental benchmarks on a real Franka Panda arm (memory-based block manipulation and previously-seen object recognition).',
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
      org: 'UPSSITECH 5A capstone industrial project.',
      bullets: [
        'ROS 2 Jazzy + Gazebo Harmonic digital twin & supervision: PlanSys2/PDDL L1 orchestrator, ISO/TS 15066 safety & cascaded e-stop, Yaskawa HC10/HC10DT (ros2_control), Stäubli TX2-60L, TIAGo, Montrac, ZED 2 (RGB-D, OpenCV), React/TS HMI (ws://:9090).',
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
        'Built Path Planning Studio (React, Three.js / R3F, Cloud Run): 3D kinematic simulator with RRT*, QP minimum-curvature, Laplacian smoothing, hybrid RRT* + QP, and live G-G telemetry.',
        'Built the 2D Pygame simulator, FOV sensor model, CSV cone loader, closed-loop benchmark, and contributed to PyTorch cone detection and ROS/Python/C++ control & vision modules.',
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
        '1st place inter-schools ahead of INSA, ENSEEIHT, ENAC — multi-drone mission planning and operational coordination engines (React 19, TypeScript, Leaflet, IGN, Open-Meteo).',
      ],
      links: [{ label: 'hackathon-gendarmerie-drones', href: repos['hackathon-drones'] }],
    },
    {
      title: 'Projet Fil Rouge — Autonomous Mobile Robot',
      when: '2024 – 2025',
      bullets: [
        'Team of 6 (Arduino, Raspberry Pi, RPLiDAR ICP, voice, ball tracking): Web Bluetooth SPA HMI, MJPEG camera stream, ball-centring control, voice timing (PFR2), plus pure C11 colour-ball detector (PFR).',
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
