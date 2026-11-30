// CV français. Doit tenir strictement sur une page A4 (vérifié via python tools/cv_pdf.py --png).
// Aucun numéro de téléphone ni adresse postale personnelle sur cette page publique.

import { external, repos } from '../site';
import { frenchTypography } from '../../i18n/typography';
import type { CvContent } from './types';

const fr: CvContent = {
  lang: 'fr',

  meta: {
    title: 'CV — Robotique, Vision 3D & IA | Guilhem Carmouze',
    description:
      'CV d’une page de Guilhem Carmouze, étudiant ingénieur 5A en robotique à Toulouse : stage AIST Japon (3DGS, ROS 2, SVLR), PGE Usine 4.0, TLSe Racing, Hackathon Division Drone.',
  },

  ui: {
    sheetLabel: 'Curriculum vitae de Guilhem Carmouze',
    download: 'Télécharger le PDF',
    print: 'Imprimer',
    pageNote: 'Une page A4.',
    pdfWord: 'PDF',
    sizeUnit: 'Ko',
    code: 'Code',
  },

  header: {
    title: 'Élève ingénieur — Robotique, Vision 3D & Systèmes Autonomes',
    location: 'Toulouse, France',
    seeking: {
      tag: 'Recherche',
      text: 'Stage de fin d’études (20–24 semaines) dès mars 2027, Toulouse.',
      fields: 'Robotique, vision 3D, IA, systèmes autonomes.',
    },
  },

  headings: {
    education: 'Formation',
    research: 'Expérience de recherche',
    projects: 'Projets d’ingénierie',
    skills: 'Compétences',
    languages: 'Langues',
    other: 'Autre expérience',
  },

  education: [
    {
      title: 'Diplôme d’ingénieur — Systèmes Robotiques et Interactifs (SRI)',
      when: '2024 – juin 2027',
      org: 'UPSSITECH, Université de Toulouse (niveau Master 2, CTI/EUR-ACE), enseigné avec des chercheurs du LAAS-CNRS et de l’IRIT.',
    },
    {
      title: 'Cycle préparatoire intégré (CUPGE)',
      when: '2022 – 2024',
      org: 'UPSSITECH, Université de Toulouse — Mathématiques, Physique, Informatique.',
    },
  ],

  research: [
    {
      title: 'Stagiaire de recherche en vision par ordinateur',
      when: 'Avril – août 2026',
      org: 'AIRC — Computer Vision Research Team, AIST, Tsukuba, Japon (en anglais, rapport de 29 pages).',
      bullets: [
        'ArtiFixer-360 : pipeline vidéo pinhole vers navigation 360° (COLMAP, 3DGRUT, rig 14 vues 110°, synchronisation profondeur/occlusions sur diffusion vidéo 14B, distillation géométrie verrouillée) sur cluster HPC ABCI (4 GPU, PBS/Singularity) ; +23 602 lignes, 119 tests.',
        '−27 % d’erreur MAE de profondeur inter-vues avant distillation (0,0340 à 0,0247) et MAE temporelle de 0,037 à 0,020 (référence 117 images) ; l’évaluation sur 154 images a orienté une refonte centrée géométrie.',
        'Simulation & ROS 2 : grille d’occupation 5 cm, A* et panoramas 4096×2048 sous DISCOVERSE/MuJoCo (nav_3dgs_pano) ; interface ROS 2 Humble à 4 nœuds pour Kachaka avec chien de garde 20 Hz et gRPC (inférence découplée sur main).',
        'SVLR (CNRS-AIST JRL) : contribution aux bancs d’essai sur bras réel Franka Panda (manipulation de blocs avec mémoire et reconnaissance d’objets déjà vus).',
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
      title: 'PGE Usine 4.0 — Cellule collaborative Salle 315 MFJA',
      when: '2026 – 2027',
      tag: 'En cours',
      org: 'Projet industriel de fin d’études (UPSSITECH 5A).',
      bullets: [
        'Jumeau numérique & supervision ROS 2 Jazzy + Gazebo Harmonic : orchestrateur L1 PlanSys2/PDDL, sécurité ISO/TS 15066 & arrêt d’urgence cascadé, Yaskawa HC10/HC10DT (ros2_control), Stäubli TX2-60L, TIAGo, Montrac, ZED 2 (RGB-D, OpenCV), IHM React/TS (ws://:9090).',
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
        'Développement de Path Planning Studio (React, Three.js / R3F, Google Cloud Run) : simulateur cinématique 3D intégrant RRT*, optimisation QP, lissage laplacien, pipeline hybride RRT* + QP et télémétrie G-G.',
        'Simulateur 2D Pygame, modèle capteur FOV, chargeur CSV, banc en boucle fermée, détection de cônes PyTorch et modules ROS/Python/C++.',
      ],
      links: [
        { label: 'Path-Planning-Studio', href: repos['Path-Planning-Studio'] },
        { label: 'Démo en ligne', href: external.pathPlanningDemo },
        { label: 'TLSe_Racing_Driverless', href: repos.TLSe_Racing_Driverless },
      ],
    },
    {
      title: 'Hackathon Gendarmerie nationale — Division Drone',
      when: '2026',
      bullets: [
        '1re place inter-écoles devant INSA, ENSEEIHT, ENAC — moteurs de planification et de coordination multi-drones (React 19, TypeScript, Leaflet, IGN, Open-Meteo).',
      ],
      links: [{ label: 'hackathon-gendarmerie-drones', href: repos['hackathon-drones'] }],
    },
    {
      title: 'Projet Fil Rouge — Robot mobile autonome',
      when: '2024 – 2025',
      bullets: [
        'Équipe de 6 (Arduino, Raspberry Pi, RPLiDAR ICP, commande vocale, suivi de balle) : IHM monopage Web Bluetooth, flux MJPEG, loi de centrage, cadencement vocal (PFR2) et détecteur de balles couleur en C11 pur (PFR).',
      ],
      links: [
        { label: 'PFR2', href: repos.PFR2 },
        { label: 'PFR', href: repos.PFR },
      ],
    },
  ],

  skills: [
    { group: 'Robotique & Simulation', items: 'ROS 2 (Jazzy, Humble), Gazebo Harmonic, MuJoCo, DISCOVERSE, PlanSys2 / PDDL, ros2_control, ISO/TS 15066, A*, RRT*, QP' },
    { group: 'Vision 3D & IA', items: '3D Gaussian Splatting (3DGRUT, Splatfacto), COLMAP, Diffusion vidéo (ArtiFixer), PyTorch, OpenCV, ZED 2 (RGB-D), Géométrie panoramique' },
    { group: 'Langages & Web', items: 'Python, C, C++, TypeScript, JavaScript, React, Three.js, Leaflet, WebSocket, Web Bluetooth' },
    { group: 'Outils & HPC', items: 'Docker, Singularity, HPC (PBS / ABCI), Git, Linux, pytest, Google Cloud Run' },
  ],

  languages: [
    { name: 'Français', level: 'langue maternelle' },
    { name: 'Anglais', level: 'professionnel (stage de 4 mois au Japon)' },
    { name: 'Espagnol', level: 'notions' },
  ],

  other: [
    {
      title: 'Assistant administratif',
      when: '2022 – 2024',
      org: 'ALTINET, Tarbes',
    },
  ],
};

export default frenchTypography(fr);
