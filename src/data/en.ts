// English copy. Grounded in verified repositories and project documentation.

import type { SiteContent } from './types';

const en: SiteContent = {
  lang: 'en',
  locale: 'en-GB',

  meta: {
    homeTitle: 'Guilhem Carmouze | Robotics, 3D Vision & Autonomous Systems',
    homeDescription:
      'Final-year robotics engineering student at UPSSITECH in Toulouse (AIST research intern, Japan, 2026): 3D Gaussian Splatting, ROS 2, collaborative robotics (Usine 4.0), autonomous systems.',
    ogAlt: 'The name Guilhem Carmouze over a building made of Gaussian splats, drawn like a blueprint, with a red planned path leading through a doorway',
  },

  ui: {
    skipToContent: 'Skip to content',
    nav: {
      label: 'Main',
      home: 'Guilhem Carmouze, home',
      work: 'Work',
      cv: 'CV',
      github: 'GitHub',
      switchTo: 'FR',
      switchLabel: 'Version française',
    },
    readCase: 'Read the case study',
    caseSoon: 'Case study',
    backToRun: 'Back to the 3D scene',
    code: 'Code',
    report: 'Report (PDF)',
    video: 'Video',
    repository: 'Repository',
    repositoryLabel: 'Repository:',
    external: 'opens on another site',
    caseLabels: {
      role: 'Role',
      team: 'Team',
      period: 'Period',
      organisation: 'Organisation',
      stack: 'Stack',
      summary: 'Overview',
      problem: 'Problem',
      built: 'Architecture & implementation',
      result: 'Key outcomes',
      context: 'Context',
      builtTitle: 'What I built',
      results: 'Measured results',
      failed: 'Limitations & design trade-offs',
      credits: 'Attribution & references',
      links: 'Links',
      next: 'Next project',
      allWork: 'All five projects',
    },
    footer: {
      rights: 'Guilhem Carmouze, Toulouse, France.',
      built: 'The home backdrop is generated client-side in WebGL: procedural 3D Gaussians, a sliced occupancy grid, and an A* trajectory.',
      contact: 'Contact',
    },
  },

  person: {
    line: 'Final-year robotics engineering student at UPSSITECH (University of Toulouse). Former computer vision research intern at AIST in Tsukuba, Japan (2026). Focused on 3D Gaussian Splatting, ROS 2 robotics, and autonomous systems.',
    school: 'UPSSITECH, University of Toulouse — Robotic and Interactive Systems (SRI), Master’s-level engineering degree taught with LAAS-CNRS and IRIT researchers (graduating June 2027).',
    city: 'Toulouse, France',
    languages: 'French (native), English (professional), Spanish (basic)',
  },

  seeking: {
    tag: 'Seeking',
    short: '20–24 week end-of-studies internship from March 2027 — Toulouse',
    long: 'Looking for a 20–24 week end-of-studies internship starting March 2027 in Toulouse.',
    fields: 'Robotics, 3D vision, AI, autonomous systems.',
  },

  home: {
    heroLinks: { cv: 'CV', github: 'GitHub', linkedin: 'LinkedIn', email: 'Email', skip: 'Skip to project index' },
    cue: { scroll: 'Scroll to move forward', swipe: 'Swipe up to move forward', start: 'Start the run' },
    posterAlt: 'A building made of Gaussian splats, drawn like a blueprint, with a red planned path leading through a doorway',
    start3d: 'Start the 3D run',

    run: {
      intro: {
        building: 'Building the scene',
        training: 'Training',
        slicing: 'Slicing the occupancy grid',
        planning: 'Planning with A*',
        iterations: '/ 30,000 iterations',
        gaussians: 'Gaussians',
        residual: 'Residual',
        grid: 'Occupancy grid',
        path: 'A* path',
        pending: 'pending',
        cells: 'cells, 10 cm',
        skip: 'Skip the intro: scroll, click or press a key',
      },
      hud: {
        label: 'Run instruments',
        waypoint: 'Waypoint',
        pose: 'Pose',
        run: 'Run',
        gaussians: 'Gaussians',
        mapAlt: 'Occupancy grid of the building with the planned path and the current position',
        jump: 'Jump to a waypoint',
        planView: 'Plan view',
      },
      zones: { lobby: 'Lobby', vestibule: 'Vestibule', aist: 'AIST room', track: 'Cone track', factory: 'Usine 4.0 cell', pen: 'Fil Rouge arena' },
      view: { prefix: 'View:', colour: 'colour', depth: 'depth', ellipsoids: 'ellipsoids' },
      lens: { depth: 'Lens: depth (L)', ellipsoids: 'Lens: raw ellipsoids (L)' },
      bearing: 'Ball bearing',
      perf: {
        title: 'Performance',
        frame: 'Frame',
        gpu: 'GPU time',
        scale: 'Render scale',
        level: 'level',
        splats: 'Gaussians drawn',
        sort: 'Depth sort',
        long: 'Last long frame',
        device: 'GPU',
        none: 'none',
        auto: 'Auto',
        script: 'script',
        browser: 'browser',
      },
    },

    waypoints: {
      hero: 'Start',
      aist: 'AIST, 360° dataset',
      tlse: 'TLSe Racing',
      usine: 'Usine 4.0',
      pfr: 'Projet Fil Rouge',
      work: 'Project index',
      contact: 'Contact',
    },

    aist: {
      kicker: 'Research internship, AIST, Tsukuba, Japan — April to August 2026.',
      title: '360-degree navigation observations from 3D Gaussian Splatting',
      host: 'Computer Vision Research Team, Artificial Intelligence Research Center (AIRC), AIST.',
      giant: '360°',
      stageTitle: 'The source camera sees only ~12% of the sphere per pose.',
      text: [
        'Visual navigation models expect full 360° observations, whereas a 3DGS scene reconstructed from plain pinhole video leaves unobserved views filled with floaters and needle artefacts.',
        'ArtiFixer-360 extends NVIDIA’s ArtiFixer with a world-locked 14-view 110° rig, depth- and occlusion-aware reprojection sync across a 14B video diffusion model, and geometry-locked distillation on ABCI 4-GPU nodes.',
        'Reference-free acceptance gates on the full 154-frame evaluation isolated residual distillation drift and directly guided a geometry-first redesign.',
      ],
      rawLabel: 'Raw 3DGRUT render',
      fixedLabel: 'After ArtiFixer-360',
      caption: 'Raw 3DGRUT equirectangular render vs. early repaired output on a 154-frame indoor sequence.',
      stillAlt: '360-degree panorama of a living room. Left of the divider: raw 3DGRUT render with floaters and holes. Right: the repaired output.',
      slider: 'Position of the divider between the raw and repaired panorama',
      roomNote: 'The surrounding 3D room is built from this panorama.',
      figures: {
        rig: {
          value: '14',
          meaning: 'overlapping 110° views per pose in a world-locked rig denoised jointly by a 14B video diffusion model.',
        },
        depth: {
          value: '−27%',
          meaning: 'cross-view depth-overlap MAE reduction (0.0340 to 0.0247) before distillation via depth-aware synchronisation.',
        },
      },
    },

    svlr: {
      title: 'SVLR Benchmarks (Franka Panda)',
      text: 'At AIST I also contributed to experimental benchmarks for SVLR (Scalable, Training-Free Visual Language Robotics, CNRS-AIST JRL) on a real Franka Panda robot arm, evaluating memory-based block manipulation and previously-seen object recognition.',
    },

    tlse: {
      kicker: 'TLSe Racing — Formula Student Driverless (2025–2026).',
      title: 'Simulation, planning & perception for driverless racing',
      marquee: 'Formula Student driverless',
      mine: 'Developed Path Planning Studio (a 3D kinematic web simulator in React, Three.js, and Google Cloud Run) and designed a hybrid planner combining RRT and quadratic programming (QP) for curvature and apex optimisation.',
      team: 'Built the 2D Pygame cone-track simulator, configurable field-of-view sensor model, typed CSV track loader, and closed-loop benchmark suite.',
      also: 'Also worked on PyTorch cone-detection models and ROS/Python/C++ control and vision modules.',
      demo: 'Interactive sensor sector: adjust range and opening angle to filter visible cones.',
      range: 'Range',
      opening: 'Opening',
      selected: 'cones selected',
    },

    usine: {
      kicker: 'PGE Usine 4.0 — Salle 315 MFJA (2026–2027).',
      title: 'Usine 4.0',
      status: 'In progress',
      text: 'Digital twin and supervision of a reconfigurable collaborative production cell in ROS 2 Jazzy and Gazebo Harmonic: PlanSys2/PDDL L1 orchestrator, ISO/TS 15066 safety and cascaded e-stop, Yaskawa HC10/HC10DT (ros2_control), Stäubli TX2-60L, TIAGo, Montrac shuttles, ZED 2 RGB-D OpenCV perception, and a React/TypeScript web HMI over WebSocket (:9090).',
      note: 'Public team repositories below. The 3D hall in the scene is a procedural blueprint representation.',
    },

    pfr: {
      kicker: 'Projet Fil Rouge — Autonomous Mobile Robot (UPSSITECH, 2024–2025).',
      title: 'A mobile robot driven over Web Bluetooth',
      mine: 'Built in a team of six combining Arduino motor control, Raspberry Pi vision, RPLiDAR ICP mapping, voice commands, and ball tracking. I developed the Web Bluetooth single-page HMI, integrated the MJPEG camera stream, and implemented the ball-centring control law and voice command timing.',
      team: 'The preceding semester, I co-wrote a pure C11 colour-ball detector from scratch with no external vision libraries.',
      before: 'The web SPA preserves the Bluetooth session across manual pad, voice, and tracking modes.',
      feedWall: 'On the wall:',
      feed: 'Live camera stream from the Raspberry Pi with ball tracking overlays.',
      hmi: 'Mobile Web Bluetooth interface driving the robot.',
      demo: 'Move the pointer over the arena: the target moves and the robot tracks its bearing.',
      robotAlt: 'Four-wheeled mobile robot in its test arena beside its live RPLiDAR scan and SLAM map',
    },

    index: {
      title: 'Project index',
      text: 'Direct access to the five case studies.',
      room: 'See in 3D run',
      rows: {
        'aist-360-navigation': {
          when: '2026',
          name: 'AIST Research Internship — 360° 3DGS & SVLR',
          line: '14-view diffusion pipeline for 360° navigation data from 3D Gaussian Splatting, DISCOVERSE/MuJoCo sim, ROS 2 Kachaka interface, and Franka Panda SVLR benchmarks.',
        },
        'usine-4-0': {
          when: '2026–2027',
          name: 'PGE Usine 4.0 — Salle 315 MFJA',
          line: 'ROS 2 Jazzy + Gazebo Harmonic digital twin and supervision: PlanSys2/PDDL L1 orchestrator, ISO/TS 15066 safety, Yaskawa/Stäubli/TIAGo/Montrac, ZED 2 perception, React/TS HMI.',
        },
        'hackathon-gendarmerie-drones': {
          when: '2026',
          name: 'Hackathon Gendarmerie nationale — Division Drone',
          line: '1st place inter-schools (ahead of INSA, ENSEEIHT, ENAC). Web decision-support tool for multi-drone mission planning and coordination (React 19, TypeScript, Leaflet).',
        },
        'tlse-racing-driverless': {
          when: '2025–2026',
          name: 'TLSe Racing — Formula Student Driverless',
          line: 'Path Planning Studio (React, Three.js, Cloud Run), hybrid RRT + QP curvature/apex planner, 2D Pygame simulator & FOV sensor, PyTorch cone detection, ROS/Python/C++.',
        },
        'projet-fil-rouge': {
          when: '2024–2025',
          name: 'Projet Fil Rouge — Autonomous Mobile Robot',
          line: 'Team of 6: Web Bluetooth single-page HMI, MJPEG camera stream, ball-centring control law, voice timing (PFR2), and pure C11 colour-ball detector (PFR).',
        },
      },
    },

    contact: { title: 'Get in touch.' },
  },

  // ------------------------------------------------------------------ case studies
  work: {
    'aist-360-navigation': {
      metaTitle: '3D Gaussian Splatting for 360° Navigation | Guilhem Carmouze',
      metaDescription:
        'Research internship at AIST (Tsukuba, Japan): 360° navigation dataset pipeline from 3D Gaussian Splatting, ABCI HPC diffusion sync, ROS 2 Kachaka interface, and SVLR Franka Panda benchmarks.',
      kicker: 'Research internship — AIST, Tsukuba, Japan (April to August 2026)',
      title: '360-degree navigation observations from 3D Gaussian Splatting',
      outcome:
        'Built an end-to-end pipeline turning plain pinhole video into 360° navigation observations via 3D Gaussian Splatting and synchronised multi-view video diffusion on ABCI 4-GPU nodes, alongside a DISCOVERSE/MuJoCo simulation, a ROS 2 Humble Kachaka interface, and Franka Panda SVLR benchmarks.',
      window: { word: '360°', media: 'panoRepaired' },
      meta: {
        role: 'Research intern — primary author of artifixer-360-pipeline (360° extension), nav_3dgs_pano, and KachakaNavigation; benchmark contributor on SVLR (Franka Panda).',
        team: 'Computer Vision Research Team, Artificial Intelligence Research Center (AIRC)',
        period: '15 April to 21 August 2026',
        organisation: 'AIST — National Institute of Advanced Industrial Science and Technology, Tsukuba, Japan',
        stack: 'Python, PyTorch, 3DGRUT, Splatfacto, COLMAP, DISCOVERSE, MuJoCo, ArtiFixer (14B video diffusion), ROS 2 Humble, PBS/Singularity (ABCI HPC), pytest',
      },
      lead: {
        kind: 'compare',
        before: 'panoRaw',
        after: 'panoRepaired',
        beforeLabel: 'Raw 3DGRUT render',
        afterLabel: 'Repaired output',
        alt: '360-degree equirectangular panorama of a living room comparing the raw 3DGRUT render with floaters and holes against the repaired ArtiFixer-360 output.',
        caption:
          'Raw 3DGRUT equirectangular projection (left) vs. repaired output on the 154-frame clip (right). Floaters and unobserved gaps are largely inpainted while preserving observed camera views.',
        slider: 'Position of the divider between the raw and repaired panorama',
      },
      summary: {
        problem:
          'Visual navigation policies require full 360° equirectangular observations with poses and actions, whereas a 3DGS scene built from pinhole video covers only ~12% of the sphere per pose.',
        built:
          'A DISCOVERSE/MuJoCo 5 cm A* panoramic simulator, a 4-node ROS 2 Humble Kachaka interface, and ArtiFixer-360: a world-locked 14-view 110° rig repaired jointly with depth/occlusion-aware reprojection sync and geometry-locked distillation.',
        result:
          'Cross-view depth-overlap MAE dropped 27% (0.0340 to 0.0247) before distillation and temporal warp MAE dropped from 0.037 to 0.020 on the 117-frame reference run (+23,602 lines, 119 tests).',
      },

      context: [
        {
          kind: 'text',
          body: [
            'From April to August 2026, I completed a four-month research internship in English in the Computer Vision Research Team at AIRC, AIST (Tsukuba, Japan), culminating in a 29-page technical report.',
            'The objective was to generate consistent 360° equirectangular navigation observations (paired with poses and velocity commands) from 3D Gaussian Splatting (3DGS) scenes reconstructed from ordinary pinhole video.',
            'The core bottleneck is spherical coverage: the source pinhole camera observes only 12.06% of the unit sphere per pose (93.72° × 60.93° FOV), so novel camera pitch and yaw directions expose severe 3DGS needle and floater artefacts.',
          ],
        },
        {
          kind: 'media',
          media: 'aistOutput',
          alt: 'Equirectangular 360° panorama of an indoor hallway produced by the pipeline.',
          caption: 'Sample 360° equirectangular frame generated by the pipeline from an uncalibrated indoor pinhole clip.',
        },
      ],

      built: [
        {
          kind: 'steps',
          items: [
            {
              tag: 'Phase 1 — May',
              title: 'Navigation and panoramic rendering in DISCOVERSE / MuJoCo',
              body: 'Implemented a 5 cm occupancy grid, A* path planning, waypoint following, and 4096 × 2048 equirectangular rendering from six 96° overlapping cubemap views with feather blending, logging poses, headings, and velocity commands.',
              note: 'Simulation setup using ground-truth simulator poses and a supplied .ply 3DGS scene.',
              repo: 'nav_3dgs_pano',
              repoNote: '~4,000 lines of Python',
            },
            {
              tag: 'Phase 2 — May',
              title: '3DGS reconstruction baseline from pinhole video',
              body: 'Benchmarked COLMAP + Splatfacto on a 70/30 train/eval split, reaching 26.08 dB PSNR / 0.91 SSIM at 30,000 iterations and 28.69 dB / 0.94 at 60,000 iterations.',
            },
            {
              tag: 'Phase 3 — June',
              title: 'Coverage evaluation & ROS 2 Humble Kachaka interface',
              body: 'Evaluated 3D reconstruction vs. world-generation baselines against 360° navigation coverage and MEt3R p90 criteria. In parallel, built a 4-node ROS 2 Humble interface for visual navigation on the Kachaka robot (image relay, model wrapper, command sender, robot executor) with 0.5 s stale-frame rejection, 0.2 m/s and 0.5 rad/s velocity clamps, a 20 Hz dead-man timer, dry-run mode, and typed kachaka-api gRPC bindings.',
              note: 'On main, model inference remains decoupled from the executor so safety gates can be validated independently.',
              repo: 'KachakaNavigation',
              repoNote: '~3,600 lines + tests',
            },
            {
              tag: 'Phase 4 — July',
              title: 'Diagnosing per-face panorama diffusion seams',
              body: 'Applied NVIDIA ArtiFixer to equirectangular renders and measured why independent cube-face repair fails: seam-failure rate climbed from 0.34 to 0.83 because faces denoised independently diverge at borders.',
            },
            {
              tag: 'Phase 5 — August',
              title: 'ArtiFixer-360: joint multi-view diffusion & geometry-locked distillation',
              body: 'Built a world-locked rig of 14 overlapping 110° views sharing the real camera centre. During denoising, NVIDIA’s 14B video diffusion model synchronises all 14 streams through a depth- and occlusion-aware reprojection graph before geometry-locked distillation back into the shared 3DGRUT scene and frustum-to-ERP stitching.',
              note: 'Apache-2.0 derivative of NVIDIA nv-tlabs/ArtiFixer, run on 4-GPU nodes of the ABCI HPC cluster (PBS/Singularity).',
              repo: 'artifixer-360-pipeline',
              repoNote: '+23,602 / −630 lines across 145 files, 119 tests',
            },
            {
              tag: 'Parallel contribution',
              title: 'SVLR real-robot benchmarks (Franka Panda)',
              body: 'Contributed to experimental benchmarks for SVLR (Scalable, Training-Free Visual Language Robotics, CNRS-AIST JRL) on a real Franka Panda arm, evaluating memory-based block manipulation and previously-seen object recognition.',
            },
          ],
        },
        {
          kind: 'pipeline',
          title: 'ArtiFixer-360 architecture',
          legend: { mine: 'Added or extended in artifixer-360-pipeline', upstream: 'Upstream NVIDIA components & I/O' },
          loopLabel: 'Render → joint 14-view denoising → geometry-locked distillation back into 3DGRUT',
          caption:
            'COLMAP, 3DGRUT, and the 14B diffusion weights come from upstream NVIDIA ArtiFixer. Trajectory/rig generation, depth-aware reprojection sync, distillation locks, ERP stitching, ABCI HPC jobs, and reference-free quality gates were engineered during the internship.',
          nodes: [
            { label: 'Pinhole video', mine: false },
            { label: 'COLMAP poses', mine: false },
            { label: 'Shared 3DGS scene', detail: '3DGRUT', mine: false },
            { label: 'World-locked rig', detail: '14 overlapping 110° views sharing real camera centres', mine: true, loop: true },
            { label: 'Joint diffusion sync', detail: '14 streams, 77-frame windows, depth/occlusion reprojection graph', mine: true, loop: true },
            { label: 'Geometry-locked distillation', detail: 'updates appearance without moving locked geometry', mine: true, loop: true },
            { label: 'Frustum-to-ERP stitcher', detail: 'assembles 360° panoramas', mine: true },
            { label: '360° ERP video', mine: false },
            { label: 'Reference-free gates', detail: 'depth overlap, optical flow, wrap seam, edge retention', mine: true },
          ],
        },
        {
          kind: 'media',
          media: 'aistRigCoverage',
          wide: true,
          alt: 'Equirectangular rig coverage maps showing 2 to 5 overlapping views per direction (3.27 average) vs. the 12.06% pinhole camera footprint.',
          caption:
            '14-view rig spherical coverage: every direction is observed by 2 to 5 views (mean 3.27), compared against the yellow outline of a single source pinhole frame (12.06%).',
        },
      ],

      results: [
        {
          kind: 'figures',
          items: [
            {
              value: '−27%',
              meaning: 'Cross-view depth-overlap MAE of repaired views before distillation (0.0340 → 0.0247) with depth-aware reprojection sync.',
            },
            {
              from: '0.037',
              value: '0.020',
              meaning: 'Optical-flow temporal warp MAE (raw renders vs. output) on the 117-frame reference run (14 views, 1,638 renders, ~20 min on a 4-GPU ABCI node).',
            },
          ],
        },
        {
          kind: 'table',
          caption: 'Measurements recorded on ABCI 4-GPU runs during the internship. Lower is better for error metrics; higher is better for PSNR, SSIM, and edge retention.',
          head: ['Metric', 'Value', 'Interpretation'],
          rows: [
            ['Cross-view depth-overlap MAE (before distillation)', '0.0340 → 0.0247', 'Depth-aware reprojection sync improves geometric consistency across the 14 repaired pseudo-views.'],
            ['Temporal warp MAE after distillation (baseline vs. depth+loop)', '0.0233 vs. 0.0258', 'Indicates the pseudo-view depth gain did not fully survive the subsequent distillation step.'],
            ['117-frame reference run: temporal warp MAE', '0.037 → 0.020', 'Substantial temporal smoothing; paired with 0.49 median edge retention in high-confidence regions.'],
            ['COLMAP + Splatfacto baseline (70/30 split)', '26.08 dB / 0.91 (30k) → 28.69 dB / 0.94 (60k)', 'PSNR / SSIM reference for the initial pinhole reconstruction stage.'],
            ['Pipeline codebase delta & test suite', '+23,602 / −630 lines · 119 tests', '145 files touched (121 new), plus +506 / −74 lines in companion 3DGRUT-ArtiFixer patch.'],
          ],
        },
        {
          kind: 'media',
          media: 'aistDistill',
          alt: 'Side-by-side hallway renders comparing standard ArtiFixer-360 distillation and depth-plus-loop distillation.',
          caption:
            'Qualitative comparison of distillation variants (baseline vs. depth+loop): useful for isolating residual structural drift after distillation.',
        },
      ],

      failed: [
        {
          kind: 'list',
          items: [
            { title: 'Geometry-first redesign motivated by acceptance gates.', text: 'Evaluating the full 154-frame run against reference-free visual and temporal gates showed that enforcing multi-view depth consensus only during diffusion does not prevent drift after distillation, motivating a geometry-first architecture.' },
            { title: 'Per-face cubemap repair rejected.', text: 'Repairing cube faces independently raised seam-failure rates from 0.34 to 0.83, directly driving the move to the joint 14-view world-locked rig.' },
            { title: 'Simulation vs. hardware boundary.', text: 'nav_3dgs_pano evaluates A* navigation in DISCOVERSE/MuJoCo; on KachakaNavigation, inference is kept decoupled on main so the 20 Hz dead-man timer and gRPC safety wrapper are tested independently before hardware deployment.' },
            { title: 'May stitching parity fix.', text: 'An early left-right mirror inversion in the Phase 1 cubemap stitcher was caught and resolved using synthetic reference tests against MuJoCo’s native renderer.' },
          ],
        },
      ],

      credits: [
        {
          kind: 'list',
          items: [
            { text: 'artifixer-360-pipeline is an Apache-2.0 derivative of NVIDIA ArtiFixer (nv-tlabs/ArtiFixer) and 3DGRUT; GPU benchmarks ran on 4-GPU nodes of the ABCI cluster.' },
            { text: 'Phase 1 indoor simulation builds on DISCOVERSE and MuJoCo with a scene supplied by the host team.' },
            { text: 'SVLR (CNRS-AIST JRL): contribution scoped strictly to real-robot experimental benchmarks on a Franka Panda arm.' },
          ],
        },
      ],

      links: [
        { label: 'artifixer-360-pipeline (360° repair & distillation)', href: 'https://github.com/guilhem0908/artifixer-360-pipeline' },
        { label: 'nav_3dgs_pano (DISCOVERSE/MuJoCo navigation & ERP)', href: 'https://github.com/guilhem0908/nav_3dgs_pano' },
        { label: 'KachakaNavigation (ROS 2 Humble interface)', href: 'https://github.com/guilhem0908/KachakaNavigation' },
        { label: 'Internship report — 29 pages (PDF, English)', href: 'https://github.com/guilhem0908/artifixer-360-pipeline/blob/main/docs/assets/readme/Rapport_de_stage_2026_CARMOUZE_Guilhem.pdf' },
      ],
    },

    // ------------------------------------------------------------------ Usine 4.0
    'usine-4-0': {
      metaTitle: 'PGE Usine 4.0 — Salle 315 MFJA Digital Twin & Supervision | Guilhem Carmouze',
      metaDescription:
        'Final-year collaborative robotics project (UPSSITECH 5A): ROS 2 Jazzy & Gazebo Harmonic digital twin of Salle 315 MFJA with PlanSys2/PDDL orchestrator, ISO/TS 15066 safety, Yaskawa/Stäubli/TIAGo/Montrac, ZED 2 perception, and React/TypeScript HMI.',
      kicker: 'Final-year industrial engineering project (PGE) — UPSSITECH 5A, 2026–2027 (in progress)',
      title: 'Usine 4.0 — Collaborative cell digital twin & supervision',
      outcome:
        'Multi-robot digital twin and supervision architecture for the Salle 315 MFJA collaborative production cell in ROS 2 Jazzy and Gazebo Harmonic, combining PlanSys2/PDDL L1 orchestration, ISO/TS 15066 safety monitoring, ZED 2 RGB-D inspection, and a live React/TypeScript HMI over WebSocket.',
      meta: {
        role: 'Robotics & software systems engineer (UPSSITECH 5A cohort project — orchestration, simulation integration, safety & supervision HMI).',
        team: '5A SRI promotion engineering project (Lots L1–L8).',
        period: '2026–2027 (in progress)',
        organisation: 'UPSSITECH, University of Toulouse — Salle 315 (MFJA collaborative cell)',
        stack: 'ROS 2 Jazzy, Gazebo Harmonic, PlanSys2 / PDDL, ISO/TS 15066, ros2_control, Yaskawa HC10/HC10DT, Stäubli TX2-60L, TIAGo, Montrac, ZED 2 (OpenCV), React, TypeScript, WebSocket (:9090)',
      },
      lead: {
        kind: 'media',
        media: 'usineIhm',
        alt: 'React/TypeScript supervision HMI for the Salle 315 collaborative production cell showing stations, Montrac loops, TIAGo transfer, live camera panels, production order controls, and emergency stop.',
        caption:
          'Live supervision HMI (React / TypeScript over WebSocket :9090) displaying cell topology, active production sequence, ZED 2 camera slots, and emergency-stop controls.',
      },
      summary: {
        problem:
          'Coordinate heterogeneous industrial manipulators, collaborative robots, Montrac shuttles, and a TIAGo mobile manipulator inside a shared human-accessible cell with deterministic safety guarantees.',
        built:
          'A full ROS 2 Jazzy + Gazebo Harmonic digital twin coupled to a PlanSys2/PDDL L1 orchestrator, an ISO/TS 15066 speed-and-separation safety supervisor with cascaded e-stop, ZED 2 OpenCV quality checks, and a bidirectional React/TypeScript HMI.',
        result:
          'End-to-end simulated production sequences (Block A → TIAGo transfer → Block B → ZED 2 inspection → Stäubli rework) running live against the React HMI via rosbridge WebSocket (:9090).',
      },

      context: [
        {
          kind: 'text',
          body: [
            'The Projet de Grande Envergure (PGE) is the capstone industrial project of the 5th year in the Robotic and Interactive Systems (SRI) programme at UPSSITECH. Hosted on the Salle 315 MFJA platform, it targets a reconfigurable Industry 4.0 collaborative cell.',
            'The cell brings together distinct hardware classes: two collaborative 6-DOF Yaskawa arms (HC10DT on Station A and HC10 on Station B via ros2_control / MotoROS2), a fast Stäubli TX2-60L industrial arm for defect rework, two independent Montrac shuttle loops, a TIAGo mobile manipulator for inter-block transfers in a shared corridor, and ZED 2 RGB-D cameras for visual quality inspection.',
          ],
        },
        {
          kind: 'media',
          media: 'usineCelluleJ1',
          wide: true,
          alt: 'Synoptic view of the Salle 315 MFJA HMI connected to ROS 2 and Gazebo Harmonic showing Zone A (Yaskawa HC10DT, Montrac A), TIAGo, Zone B (Yaskawa HC10, Montrac B, Stäubli TX2), watchdog status, and live J1 sequence log.',
          caption:
            'Real-time cell synoptic connected to Gazebo Harmonic over ROS 2: Yaskawa HC10DT / HC10 stations, Montrac A/B shuttles, TIAGo transfer corridor, watchdog telemetry (26 ms), and J1 sequence execution.',
        },
      ],

      built: [
        {
          kind: 'steps',
          items: [
            {
              tag: 'L1 Orchestration',
              title: 'PlanSys2 / PDDL mission supervisor & WebSocket bridge',
              body: 'Designed the L1 orchestrator node (mfja_orchestrator) modelling cell states and transitions in PDDL (salle315_domain.pddl) with a deterministic execution fallback and a bidirectional rosbridge-compatible WebSocket server on port 9090.',
              repo: 'usine40-ihm',
              repoNote: 'React/TypeScript HMI + L1 orchestrator',
            },
            {
              tag: 'Safety',
              title: 'ISO/TS 15066 collaborative monitoring & cascaded e-stop',
              body: 'Integrated Speed and Separation Monitoring (SSM) zones around TIAGo and the collaborative stations alongside a hardware/software cascaded emergency stop (FAULT_LOCKED latching, watchdog timeout monitoring, and explicit operator reset).',
            },
            {
              tag: 'Cell & Robotics',
              title: 'ROS 2 Jazzy + Gazebo Harmonic integration across all subsystems',
              body: 'Unified the upstream MFJA Gazebo environment with ros2_control interfaces for the Yaskawa HC10/HC10DT arms, Stäubli TX2-60L rework trajectories, Montrac intra-block shuttles, TIAGo corridor navigation, and ZED 2 RGB-D OpenCV inspection.',
              repo: 'usine40-bis',
              repoNote: 'Full ROS 2 Jazzy + Gazebo Harmonic workspace & E2E verification',
            },
          ],
        },
        {
          kind: 'pipeline',
          title: 'Cell supervision & execution loop',
          legend: { mine: 'Orchestration, safety & HMI integration', upstream: 'Simulated/physical equipment interfaces' },
          loopLabel: '5 Hz safety monitoring & continuous telemetry stream over WebSocket (:9090)',
          caption:
            'Bidirectional data flow separating deterministic PDDL task scheduling and ISO/TS 15066 safety enforcement in ROS 2 Jazzy from the operator React/TypeScript web frontend.',
          nodes: [
            { label: 'React / TypeScript HMI', detail: 'Production orders, live synoptic, ZED feeds, E-stop (:5173 / :8080)', mine: true },
            { label: 'WebSocket Bridge (:9090)', detail: 'Bidirectional JSON commands & state telemetry', mine: true, loop: true },
            { label: 'L1 Orchestrator (PlanSys2 / PDDL)', detail: 'Task planning, preconditions, sequence dispatch', mine: true, loop: true },
            { label: 'Safety Supervisor (ISO/TS 15066)', detail: 'SSM distance zones, watchdog & FAULT_LOCKED e-stop', mine: true, loop: true },
            { label: 'ROS 2 Jazzy / Gazebo Harmonic', detail: 'HC10/HC10DT (ros2_control), Stäubli TX2-60L, TIAGo, Montrac, ZED 2', mine: false, loop: true },
          ],
        },
      ],

      results: [
        {
          kind: 'list',
          items: [
            { title: 'Automated end-to-end simulation.', text: 'Nominal J1 production, TIAGo A→B transfer, ZED 2 OpenCV quality control, Stäubli TX2 rework, ISO/TS 15066 slow-down/stop, and watchdog/e-stop fault recovery all execute end-to-end in Gazebo Harmonic (scripts/run_e2e_demo.py).' },
            { title: 'Reproducible onboarding & offline CI.', text: 'Includes full colcon build scripts, offline pytest suites covering the orchestrator and safety supervisor, and a standalone HMI demo mode for browser inspection without ROS 2.' },
          ],
        },
      ],

      failed: [
        {
          kind: 'list',
          items: [
            { title: 'Ongoing physical hardware commissioning.', text: 'As a 2026–2027 capstone project in progress, full sim-to-real validation across the physical Yaskawa MotoROS2 bridge, Montrac PLC, and TIAGo hardware is continuing on the Salle 315 floor.' },
          ],
        },
      ],

      credits: [
        {
          kind: 'list',
          items: [
            { text: 'Developed collaboratively by the UPSSITECH 5A SRI promotion on top of the upstream mfja_3rd_floor_gz simulation and ros_yaskawa_hc10 packages.' },
          ],
        },
      ],

      links: [
        { label: '5A-SRI-PGE-USINE4-0-2026/bis (ROS 2 Jazzy + Gazebo Harmonic cell)', href: 'https://github.com/5A-SRI-PGE-USINE4-0-2026/bis' },
        { label: '5A-SRI-PGE-USINE4-0-2026/ihm-orchestrateur (L1 orchestrator & React/TS HMI)', href: 'https://github.com/5A-SRI-PGE-USINE4-0-2026/ihm-orchestrateur' },
      ],
    },

    // --------------------------------------------------- Hackathon Gendarmerie nationale
    'hackathon-gendarmerie-drones': {
      metaTitle: 'Division Drone — Multi-Drone Mission Planning | Guilhem Carmouze',
      metaDescription:
        '1st place inter-schools (French Gendarmerie Hackathon, ahead of INSA, ENSEEIHT, ENAC): React 19 / TypeScript / Leaflet decision-support tool for multi-drone planning and coordination.',
      kicker: 'Hackathon Gendarmerie nationale — Division Drone (1st place inter-schools)',
      title: 'Multi-drone mission planning & operational coordination',
      outcome:
        'Decision-support web tool for planning and coordinating multi-drone deployments around operational constraints (React 19, TypeScript, Leaflet, IGN, Open-Meteo). Awarded 1st place inter-schools ahead of teams from INSA, ENSEEIHT, and ENAC.',
      meta: {
        role: 'System design and multi-drone planning & operational coordination engines (TypeScript).',
        team: 'UPSSITECH team (inter-school competition against INSA, ENSEEIHT, ENAC).',
        period: '2026',
        organisation: 'French Gendarmerie nationale — Division Drone use case',
        stack: 'React 19, TypeScript, Vite, Leaflet, OpenStreetMap, IGN orthophotos, Open-Meteo API',
      },
      lead: {
        kind: 'media',
        media: 'hackathonOps',
        alt: 'Division Drone operational coordination view showing an operation polygon, orange priority zone, placed drones and pilots (D1, D2, T1, T2), and clipped coverage sectors on a Leaflet map.',
        caption:
          'Operational coordination view (live web prototype): clipped drone coverage footprints, priority zone weighting, pilot locations, and real-time coverage metrics.',
      },
      summary: {
        problem:
          'Field operators need a fast, explainable way to size a drone fleet for a target area with priority zones and weather constraints, then adapt the deployment live when units move or drop out.',
        built:
          'A browser-based React 19 / TypeScript application decoupling pure geometric, greedy-planning, and conflict-detection engines from the interactive Leaflet / IGN map interface.',
        result:
          'Selected 1st place among participating engineering schools (UPSSITECH ahead of INSA, ENSEEIHT, and ENAC), with deterministic coverage targeting 98% overall / 99% priority coverage and JSON mission import/export.',
      },

      context: [
        {
          kind: 'text',
          body: [
            'Built around an operational scenario proposed by the French Gendarmerie’s Division Drone, the prototype supports two consecutive phases: pre-mission resource estimation and live simulated operational coordination.',
            'To keep all core calculations deterministic, testable, and independent of UI rendering, the architecture strictly separates pure TypeScript geometric/planning engines (src/engines/) from Leaflet map layers and React state.',
          ],
        },
        {
          kind: 'media',
          media: 'hackathonHome',
          wide: true,
          alt: 'Division Drone landing screen offering Mission Planner and Operations Coordination workflows.',
          caption: 'Entry screen splitting mission planning (zone drawing, weather & resource sizing) from operations coordination (JSON import and live fleet updates).',
        },
      ],

      built: [
        {
          kind: 'steps',
          items: [
            {
              tag: 'Planning engine',
              title: 'Deterministic greedy coverage & altitude assignment',
              body: 'Samples operation polygons onto a metric grid (equirectangular local projection, 4× priority zone weighting), greedily selects candidate drone placements maximizing uncovered area while penalizing overlap, and assigns compatible drone models and altitudes under vertical separation rules (30 m default).',
              repo: 'hackathon-drones',
              repoNote: 'src/engines/planning/ & src/engines/geometry/',
            },
            {
              tag: 'Coordination engine',
              title: 'Live recalculation, conflict checks & contingency workflows',
              body: 'Recomputes clipped vector coverage polygons (coveragePolygons), vertical/overlap conflicts, and local reorganisation when operators drag drones/pilots, adjust heading or working sectors, mark units unavailable, or trigger return-to-home / emergency landing.',
              repo: 'hackathon-drones',
              repoNote: 'src/engines/operations/',
            },
            {
              tag: 'Mapping & context',
              title: 'IGN orthophotos, Open-Meteo constraints & JSON schema',
              body: 'Integrated Leaflet with OpenStreetMap and IGN orthophoto layers, address geocoding, Open-Meteo weather filtering (e.g., rain/night compatibility), and versioned JSON mission export/import (schemaVersion 1.0).',
            },
          ],
        },
      ],

      results: [
        {
          kind: 'list',
          items: [
            { title: '1st place inter-schools.', text: 'Awarded top rank by the hackathon jury ahead of teams from INSA, ENSEEIHT, and ENAC.' },
            { title: 'Explainable browser-only execution.', text: 'Zero backend required: planning, polygon clipping, overlap metrics, and conflict detection run deterministically in the browser with unit tests on the engines.' },
          ],
        },
      ],

      failed: [
        {
          kind: 'list',
          items: [
            { title: 'Decision-support prototype only.', text: 'Coverage areas use geometric approximations on a flat local projection without terrain elevation, RF propagation modelling, real drone telemetry, or aviation regulatory clearance.' },
          ],
        },
      ],

      credits: [
        {
          kind: 'list',
          items: [
            { text: 'Developed by the UPSSITECH hackathon team for the French Gendarmerie Division Drone challenge; repository forked from the team project.' },
            { text: 'Map tiles and data: OpenStreetMap, IGN, and Open-Meteo.' },
          ],
        },
      ],

      links: [
        { label: 'hackathon-gendarmerie-drones (forked repository)', href: 'https://github.com/guilhem0908/hackathon-gendarmerie-drones' },
        { label: 'Live web prototype (drone-planning.vercel.app)', href: 'https://drone-planning.vercel.app' },
      ],
    },

    // ---------------------------------------------------------------- TLSe Racing
    'tlse-racing-driverless': {
      metaTitle: 'TLSe Racing Driverless — Planning & Simulation | Guilhem Carmouze',
      metaDescription:
        'Formula Student Driverless (TLSe Racing, 2025–2026): Path Planning Studio (React, Three.js, Cloud Run), hybrid RRT + QP planner, 2D Pygame simulator & closed-loop benchmark, PyTorch cone detection, and ROS/Python/C++ modules.',
      kicker: 'TLSe Racing — Formula Student Driverless (2025–2026)',
      title: 'Simulation, hybrid RRT + QP planning & perception for driverless racing',
      outcome:
        'Built Path Planning Studio (a 3D kinematic web simulator in React, Three.js, and Google Cloud Run), designed a hybrid RRT + quadratic programming (QP) planner for curvature and apex optimisation, built the 2D Pygame simulator and FOV sensor model, and contributed to PyTorch cone detection and ROS/Python/C++ modules.',
      meta: {
        role: 'Driverless software & simulation engineer — Path Planning Studio, hybrid RRT + QP planner, 2D simulator/FOV sensor/closed-loop benchmark, PyTorch perception & ROS control modules.',
        team: 'TLSe Racing driverless sub-team.',
        period: '2025–2026 season',
        organisation: 'TLSe Racing, Formula Student team (Toulouse)',
        stack: 'React, Three.js, Google Cloud Run, Python, Pygame, PyTorch, ROS, C++, NumPy, SciPy, pytest',
      },
      videoAnchor: 'lead',
      lead: {
        kind: 'media',
        media: 'tlseClosedLoop',
        alt: 'Two views of the 2D closed-loop simulator driving a cone track: full map on the left and car-centric sensor sector view on the right.',
        caption:
          '2D closed-loop simulation on the belgium track (4 m range, 100° field of view, 2× playback): dimmed cones are unseen, coloured cones are in memory, ringed cones are inside the active sensor sector, and the red line is the paired-cone centre line.',
      },
      summary: {
        problem:
          'The driverless team needed both interactive 2D/3D simulation environments and trajectory planners capable of testing perception, cone pairing, and curvature optimisation before vehicle deployment.',
        built:
          'Path Planning Studio (3D web simulator in React/Three.js on Cloud Run), a hybrid RRT + QP planner, the 2D Pygame simulator with configurable FOV sensor and closed-loop benchmark, plus PyTorch cone detection and ROS/Python/C++ modules.',
        result:
          'Closed-loop simulator completes 3 valid laps across all 4 bundled tracks (0 cone hits on 3 tracks), complemented by a 78-run planner benchmark across 26 cone maps.',
      },

      context: [
        {
          kind: 'text',
          body: [
            'During the 2025–2026 Formula Student season with TLSe Racing’s driverless team, I worked across simulation tooling, trajectory planning, perception, and control.',
            'To iterate rapidly without waiting for track tests, I developed both a 3D browser-based kinematic studio (Path Planning Studio) and lightweight Python/Pygame simulation harnesses (TLSe_Racing_Driverless and PathPlanning), alongside PyTorch cone detection and ROS/Python/C++ vehicle stack modules.',
          ],
        },
      ],

      built: [
        {
          kind: 'steps',
          items: [
            {
              tag: '3D Web Simulator',
              title: 'Path Planning Studio (React, Three.js, Google Cloud Run)',
              body: 'Developed a 3D kinematic web simulator for Formula Student track inspection, interactive parameter tuning, and visualising planned trajectories in the browser, deployed on Google Cloud Run.',
            },
            {
              tag: 'Planning',
              title: 'Hybrid RRT + Quadratic Programming (QP) planner',
              body: 'Designed a two-stage hybrid planner combining Rapidly-exploring Random Trees (RRT) for feasible corridor discovery with quadratic programming (QP) optimisation to smooth curvature and target racing apexes.',
              repo: 'PathPlanning',
              repoNote: 'offline planner sandbox & 26-track benchmark',
            },
            {
              tag: '2D Simulation & Closed Loop',
              title: 'Pygame simulator, FOV sensor model & closed-loop benchmark',
              body: 'Built the 2D Pygame simulator, fit-to-track camera, typed CSV cone loader, and configurable field-of-view sensor (TLSe_Racing_Driverless), plus a deterministic 20 ms closed-loop controller (cone memory, Gabriel-graph blue/yellow pairing, pure pursuit, kinematic bicycle model, referee) and automated benchmarks across all bundled tracks.',
              repo: 'TLSe_Racing_Driverless',
              repoNote: '2D simulator, closed_loop/, scripts/, tests/',
            },
            {
              tag: 'Perception & Vehicle Stack',
              title: 'PyTorch cone detection & ROS / Python / C++ modules',
              body: 'Contributed to camera-based cone detection models in PyTorch and to image-processing and control modules in ROS, Python, and C++.',
            },
          ],
        },
        {
          kind: 'pipeline',
          title: '2D closed-loop simulation step (every 20 ms)',
          legend: { mine: 'Simulation & closed-loop pipeline', upstream: 'Track CSV input' },
          loopLabel: 'Sense visible cones → update memory → pair gates → pure pursuit & speed limit → kinematic bicycle',
          caption:
            'Closed-loop evaluation harness verifying perception-to-control integration under limited range, narrow field of view, and injected detection noise.',
          nodes: [
            { label: 'Track CSV', detail: 'cone coordinates read only by sensor and referee', mine: false },
            { label: 'FOV sensor model', detail: 'configurable range & opening angle', mine: true, loop: true },
            { label: 'Cone memory', detail: '0.5 m merge radius, 3-sight confirmation, 6 s decay', mine: true, loop: true },
            { label: 'Gabriel-graph gates', detail: 'blue/yellow pairs (2 m–6.5 m) & single-side fallback', mine: true, loop: true },
            { label: 'Pure pursuit & speed cap', detail: '2 m–5 m lookahead, lateral-acceleration limit', mine: true, loop: true },
            { label: 'Kinematic bicycle model', detail: 'steering and acceleration bounds', mine: true, loop: true },
            { label: 'Referee', detail: 'lap timing, cone contacts, off-track checks', mine: true },
          ],
        },
        {
          kind: 'media',
          media: 'tlsePlanners',
          wide: true,
          alt: 'Side-by-side playback of midpoint, RRT, and regularised least-squares planners on small_track.',
          caption:
            'Comparison of the three offline planners in PathPlanning on small_track (constant speed viewer): midpoint (104 m), rrt (102 m), and rrt-lsq (100 m).',
        },
      ],

      results: [
        {
          kind: 'figures',
          items: [
            {
              value: '4 / 4',
              meaning:
                'tracks completed for 3 valid laps with the default 4 m / 100° sensor (0 cone hits on 3 tracks; ≥95% gate passage).',
            },
            {
              from: '25.3',
              value: '19.5',
              unit: 's',
              meaning:
                'Best simulated lap on belgium as sensor range increases from 4 m (100°) to 12 m (120°) under the kinematic bicycle model.',
            },
          ],
        },
        {
          kind: 'table',
          caption: 'Closed-loop (32 runs, 3 laps each, deterministic seeds) and offline planner benchmarks (78 runs across 26 CSV tracks) in the public repositories.',
          head: ['Benchmark', 'Measured value', 'Notes'],
          rows: [
            ['Default 4 m / 100° closed-loop runs (4 tracks)', '3 / 3 valid laps on each', '0 cone contacts on belgium, peanut, small_track; 11/lap on hairpin track.'],
            ['Belgium lap time vs. sensor (4 m/100°, 8 m/120°, 12 m/120°)', '25.28 s → 20.32 s → 19.54 s', 'Longer lookahead permits higher safe speed under the lateral-acceleration limit.'],
            ['Ablation: no one-sided fallback (4 m / 100°)', 'Off-track on 4 / 4 tracks', 'Left track at 8–32 s; one-sided gate projection is critical on tight bends.'],
            ['Detection noise sweep (0.1 m vs. 0.2 m per axis)', '0 lost → 2 tracks lost', 'Cone memory smooths 0.1 m jitter; 0.2 m noise degrades belgium and hairpin.'],
            ['PathPlanning median solve time (midpoint, rrt, rrt-lsq)', '63 ms, 27.7 s, 34.1 s', '78 runs across 26 cone tracks.'],
          ],
        },
        {
          kind: 'media',
          media: 'tlseLaps',
          wide: true,
          alt: 'Four 2D track plots (belgium, peanut, small_track, hairpin) showing driven trajectories and cone hits.',
          caption:
            'Closed-loop trajectories across all four bundled tracks; white circles highlight the hairpin cones contacted where curvature drops below the car’s turning radius.',
        },
      ],

      failed: [
        {
          kind: 'list',
          items: [
            { title: 'Tight hairpins vs. pure centre-line tracking.', text: 'On the hairpin track, the centre line tightens to a 2.13 m radius—below the simulated car’s 2.65 m minimum turning radius—causing 11 cone contacts per lap without full-track-width apex cutting.' },
            { title: 'RRT* obstacle-disc margin on narrow gates.', text: 'In the offline PathPlanning benchmark, a 1.2 m safety disc per cone blocked RRT* corridors whenever gate width fell below 2.4 m (23 of 26 tracks), identifying the exact constraint addressed by apex-aware QP smoothing.' },
            { title: '2D simulation assumptions.', text: 'The Pygame closed-loop benchmark uses ground-truth pose, a geometric visibility sector without occlusion, and a kinematic bicycle without tyre dynamics—serving as an algorithmic testbed rather than a vehicle lap-time predictor.' },
          ],
        },
        {
          kind: 'media',
          media: 'tlsePlannerFigure',
          wide: true,
          alt: 'Grid comparing midpoint, rrt, and rrt-lsq planners across small_track, peanut, and Zandvoort_cones.',
          caption:
            'Offline planner trajectories on small_track, peanut, and Zandvoort_cones illustrating where narrow gate widths constrain RRT* without QP corridor relaxation.',
        },
      ],

      credits: [
        {
          kind: 'list',
          items: [
            { text: 'Developed within the TLSe Racing Formula Student driverless team (2025–2026 season); TLSe_Racing_Driverless and PathPlanning host the Python/Pygame simulation prototypes.' },
            { text: 'Algorithmic references: pure pursuit (Coulter, 1992), Gabriel graph gate pairing (Gabriel & Sokal, 1969), RRT* (Karaman & Frazzoli, 2011).' },
          ],
        },
      ],

      links: [
        { label: 'TLSe_Racing_Driverless (2D simulator & closed-loop benchmark)', href: 'https://github.com/guilhem0908/TLSe_Racing_Driverless' },
        { label: 'PathPlanning (offline planners, viewer & 26-track benchmark)', href: 'https://github.com/guilhem0908/PathPlanning' },
      ],
    },

    // ------------------------------------------------------------- Projet Fil Rouge
    'projet-fil-rouge': {
      metaTitle: 'Projet Fil Rouge — Web-Driven Mobile Robot | Guilhem Carmouze',
      metaDescription:
        'UPSSITECH mobile robot project (team of 6): Web Bluetooth single-page HMI, MJPEG camera stream integration, ball-centring control, voice command timing, and pure C11 colour-ball detector.',
      kicker: 'Projet Fil Rouge — UPSSITECH 3A (2024–2025)',
      title: 'A mobile robot driven over Web Bluetooth',
      outcome:
        'Built a four-wheeled autonomous mobile robot in a team of six (Arduino, Raspberry Pi, RPLiDAR ICP mapping, voice commands, ball tracking). I developed the Web Bluetooth single-page HMI, MJPEG stream integration, ball-centring control law, voice timing, and a standalone C11 colour-ball detector.',
      meta: {
        role: 'Web HMI, Web Bluetooth telemetry/control, MJPEG camera integration, ball-centring control law, voice timing (Part 2); co-author of pure C11 colour-ball detector (Part 1).',
        team: 'Team of six (Part 2 hardware robot) / pair project (Part 1 C11 vision).',
        period: 'January 2025 (Part 1) & Spring 2025 (Part 2)',
        organisation: 'UPSSITECH, University of Toulouse — SRI programme',
        stack: 'JavaScript, Web Bluetooth API, Bootstrap 5, MJPEG over HTTP, C11, CMake / GNU Make (robot platform: Arduino, Raspberry Pi, RPLiDAR, OpenCV)',
      },
      videoAnchor: 'lead',
      lead: {
        kind: 'media',
        media: 'pfrBall',
        alt: 'Robot camera feed showing blue and pink balls tracked with bounding circles and coordinates.',
        caption:
          'Live Raspberry Pi webcam feed displayed inside the web HMI: detected ball coordinates drive the real-time centring commands sent over Web Bluetooth.',
      },
      summary: {
        problem:
          'Operate a physical mobile robot from a phone or laptop across manual, voice, and visual ball-following modes without dropping the Bluetooth connection on navigation.',
        built:
          'A single-page Web Bluetooth app integrating the Raspberry Pi MJPEG stream, a visual ball-centring controller, open-loop voice sequence timing (2 s/m, 4 s/90°), plus a pure C11 ball detector with zero external vision dependencies.',
        result:
          'Demonstrated live manual driving, voice sequencing, visual ball tracking, and LiDAR SLAM in the test arena; the C11 detector locates 28/28 balls across the 20 test images at 7 ms per image on CPU.',
      },

      context: [
        {
          kind: 'text',
          body: [
            'Projet Fil Rouge spans the first two semesters of the engineering cycle at UPSSITECH: Part 1 focuses on low-level C11 software, while Part 2 transitions to a physical four-wheeled robot combining Arduino motor drivers, a Raspberry Pi camera, RPLiDAR ICP mapping, voice commands, and web supervision.',
          ],
        },
        {
          kind: 'media',
          media: 'pfrRobot',
          wide: true,
          alt: 'Four-wheeled mobile robot in the UPSSITECH test arena next to its live RPLiDAR scan and SLAM map.',
          caption:
            'The team’s mobile robot in its arena alongside live RPLiDAR scans and the accumulated SLAM map.',
        },
      ],

      built: [
        {
          kind: 'steps',
          items: [
            {
              tag: 'Part 2 — Web HMI',
              title: 'Single-page Web Bluetooth control interface',
              body: 'Built a single-page Bootstrap 5 interface swapping between hub, manual D-pad, and voice views in place so the Web Bluetooth link never drops on page reload, complete with live link-status indicators and speed controls.',
              note: 'Runs natively in desktop Chrome/Edge (and via Blueify on iOS).',
              repo: 'PFR2',
              repoNote: 'team repository (Code/IHM)',
            },
            {
              tag: 'Part 2 — Vision & Control',
              title: 'MJPEG stream integration & ball-centring law',
              body: 'Embedded the Raspberry Pi’s Wi-Fi MJPEG camera stream into the HMI and wrote the control law converting horizontal ball image coordinates (x, y) into differential Bluetooth turn/forward commands, with search rotation on target loss and safe stop on stream timeout.',
            },
            {
              tag: 'Part 2 — Voice Timing',
              title: 'Open-loop execution timing for spoken commands',
              body: 'Integrated spoken French command splitting (e.g. forward 2 m then turn 90°) and calibrated sequential actuation delays (2 s per metre, 4 s per quarter turn).',
            },
            {
              tag: 'Part 1 — Pure C11',
              title: 'Zero-dependency colour-ball detector',
              body: 'Co-wrote a pure C11 image-processing program (no OpenCV) that parses 300 × 300 text-dumped RGB images, applies colour thresholding, extracts 4-connected blobs, and outputs bounding circles and radii.',
              repo: 'PFR',
              repoNote: 'C11 detector + 159 unit/integration checks',
            },
          ],
        },
        {
          kind: 'pipeline',
          title: 'Visual ball-following control loop',
          legend: { mine: 'Web HMI, stream & control law', upstream: 'Embedded Raspberry Pi & Arduino subsystems' },
          loopLabel: 'Webcam stream → target coordinates → centring law → Web Bluetooth command → Arduino motors',
          caption:
            'Dual-channel architecture bridging Raspberry Pi Wi-Fi vision telemetry with low-latency Arduino Web Bluetooth actuation inside one browser session.',
          nodes: [
            { label: 'Raspberry Pi & Webcam', detail: 'OpenCV colour detection', mine: false },
            { label: 'MJPEG Stream + (x, y)', detail: 'served over local Wi-Fi', mine: false, loop: true },
            { label: 'Web HMI Video View', detail: 'embedded live stream', mine: true, loop: true },
            { label: 'Ball-Centring Control', detail: 'horizontal error → left / right / forward / search', mine: true, loop: true },
            { label: 'Web Bluetooth Write', detail: 'persistent SPA GATT link', mine: true, loop: true },
            { label: 'Arduino Motor Control', detail: '4 DC wheel drivers', mine: false, loop: true },
          ],
        },
        {
          kind: 'strip',
          items: [
            { media: 'pfrHmi', alt: 'Phone running the Web Bluetooth HMI driving the robot down a corridor.', caption: 'Phone HMI driving the physical robot in manual mode.' },
            { media: 'pfrPad', alt: 'Manual control pad on a phone steering the robot across a hall.', caption: 'Manual D-pad and speed controls in action.' },
            { media: 'pfrVoice', alt: 'Voice control view triggering autonomous robot movement.', caption: 'Voice mode executing timed motion commands.' },
          ],
        },
        {
          kind: 'media',
          media: 'pfrPipeline',
          wide: true,
          alt: 'Part 1 C11 colour-ball detection pipeline: input image, threshold masks, and detected circles.',
          caption:
            'Part 1 C11 pipeline: 300 × 300 RGB input, per-colour 4-connected masks, and centroid/radius extraction without external libraries.',
        },
      ],

      results: [
        {
          kind: 'figures',
          items: [
            {
              value: '28 / 28',
              meaning:
                'balls correctly localised across the 20 Part 1 evaluation photos (0 false positives across 3 empty scenes), verified by 159 automated checks.',
            },
          ],
        },
        {
          kind: 'table',
          caption: 'Part 1 pure C11 detector evaluation across the 20 test scenes (300 × 300 RGB, CPU-only).',
          head: ['Metric', 'Value', 'Notes'],
          rows: [
            ['Median (max) centre error across 28 balls', '4.1 px (18.0 px)', 'Worst case occurs on close-up orange/yellow specular highlights.'],
            ['Median (min) IoU', '0.85 (0.59)', 'Blue spheres localised within a few pixels.'],
            ['Runtime per 300 × 300 image', '7 ms (Linux) / 40 ms (Windows)', 'Includes parsing a 1 MB ASCII image dump on a single laptop CPU core.'],
            ['Automated test suite', '101 + 58 checks', '101 module unit checks + 58 end-to-end binary regression checks.'],
          ],
        },
        {
          kind: 'media',
          media: 'pfrContact',
          wide: true,
          alt: 'Contact sheet of all 20 Part 1 test scenes showing detected balls and empty-scene rejections.',
          caption:
            'Full 20-scene contact sheet output from the compiled C11 binary, including the 3 empty floor scenes.',
        },
      ],

      failed: [
        {
          kind: 'list',
          items: [
            { title: 'Sensitivity to ambient lighting.', text: 'Fixed RGB thresholds in Part 1 drop recall under a 30% synthetic darkening sweep (0/7 yellow balls at 70% brightness), showing why adaptive HSV/camera calibration is needed in uncontrolled lighting.' },
            { title: 'Open-loop voice timing.', text: 'Because the Arduino chassis lacked wheel encoders, voice step timing relied on calibrated durations (2 s/m, 4 s/90°) rather than closed-loop odometry.' },
            { title: 'Browser constraints.', text: 'Web Bluetooth requires Chromium-based browsers on desktop/Android or dedicated iOS bridge browsers.' },
          ],
        },
      ],

      credits: [
        {
          kind: 'list',
          items: [
            { text: 'Part 2 robot platform built collaboratively by a team of six UPSSITECH students (PFR2 holds code, report, slides, and demo recordings).' },
            { text: 'Part 1 C11 detector (PFR) co-developed in pairs and extended with automated regression tests.' },
          ],
        },
      ],

      links: [
        { label: 'PFR2 (team robot repository: Code/IHM, report, demos)', href: 'https://github.com/waliwassim/PFR2' },
        { label: 'PFR (pure C11 colour-ball detector & test suite)', href: 'https://github.com/guilhem0908/PFR' },
      ],
    },
  },
};

export default en;
