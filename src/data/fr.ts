// Texte français. Aligné sur en.ts et les dépôts vérifiés.
// La typographie française est appliquée à l’export via frenchTypography.

import { frenchTypography } from '../i18n/typography';
import type { SiteContent } from './types';

const fr: SiteContent = {
  lang: 'fr',
  locale: 'fr-FR',

  meta: {
    homeTitle: 'Guilhem Carmouze | Robotique, Vision 3D & Systèmes Autonomes',
    homeDescription:
      'Étudiant ingénieur en robotique en dernière année à l’UPSSITECH à Toulouse (stagiaire à l’AIST au Japon en 2026) : 3D Gaussian Splatting, ROS 2, Usine 4.0, systèmes autonomes.',
    ogAlt: 'Le nom Guilhem Carmouze sur un bâtiment fait de splats gaussiens, dessiné comme un plan technique, avec un chemin rouge planifié qui traverse une porte',
  },

  ui: {
    skipToContent: 'Aller au contenu',
    nav: {
      label: 'Principale',
      home: 'Guilhem Carmouze, accueil',
      work: 'Projets',
      cv: 'CV',
      github: 'GitHub',
      switchTo: 'EN',
      switchLabel: 'English version',
    },
    readCase: 'Lire l’étude de cas',
    caseSoon: 'Étude de cas',
    backToRun: 'Retour à la scène 3D',
    code: 'Code',
    report: 'Rapport (PDF)',
    video: 'Vidéo',
    repository: 'Dépôt',
    repositoryLabel: 'Dépôt :',
    external: 'ouvre un autre site',
    caseLabels: {
      role: 'Rôle',
      team: 'Équipe',
      period: 'Période',
      organisation: 'Organisation',
      stack: 'Technologies',
      summary: 'Vue d’ensemble',
      problem: 'Problème',
      built: 'Architecture & réalisation',
      result: 'Résultats clés',
      context: 'Contexte',
      builtTitle: 'Ce que j’ai réalisé',
      results: 'Résultats mesurés',
      failed: 'Limites & choix d’ingénierie',
      credits: 'Attribution & références',
      links: 'Liens',
      next: 'Projet suivant',
      allWork: 'Les cinq projets',
    },
    footer: {
      rights: 'Guilhem Carmouze, Toulouse, France.',
      built: 'La scène de la page d’accueil est générée dans le navigateur en WebGL : gaussiennes 3D procédurales, grille d’occupation et trajectoire A*.',
      contact: 'Contact',
    },
  },

  person: {
    line: 'Étudiant ingénieur en robotique en dernière année à l’UPSSITECH (Université de Toulouse). Stagiaire de recherche à l’AIST au Japon en 2026. Spécialisé en 3D Gaussian Splatting, robotique ROS 2 et systèmes autonomes.',
    school: 'UPSSITECH, Université de Toulouse — Systèmes Robotiques et Interactifs (SRI), diplôme d’ingénieur (niveau Master 2) enseigné avec des chercheurs du LAAS-CNRS et de l’IRIT (diplôme prévu en juin 2027).',
    city: 'Toulouse, France',
    languages: 'Français (langue maternelle), anglais (professionnel), espagnol (notions)',
  },

  seeking: {
    tag: 'Recherche',
    short: 'Stage de fin d’études (20–24 semaines) à partir de mars 2027 — Toulouse',
    long: 'Je recherche un stage de fin d’études (20–24 semaines) à partir de mars 2027 dans la région toulousaine.',
    fields: 'Robotique, vision 3D, IA, systèmes autonomes.',
  },

  home: {
    heroLinks: { cv: 'CV', github: 'GitHub', linkedin: 'LinkedIn', email: 'E-mail', skip: 'Accéder à l’index des projets' },
    cue: { scroll: 'Faire défiler pour avancer', swipe: 'Glisser vers le haut pour avancer', start: 'Lancer la visite' },
    posterAlt: 'Un bâtiment fait de splats gaussiens, dessiné comme un plan technique, avec un chemin rouge planifié qui traverse une porte',
    start3d: 'Lancer la scène 3D',

    run: {
      intro: {
        building: 'Construction de la scène',
        training: 'Entraînement',
        slicing: 'Découpe de la grille d’occupation',
        planning: 'Planification avec A*',
        iterations: '/ 30 000 itérations',
        gaussians: 'Gaussiennes',
        residual: 'Résidu',
        grid: 'Grille d’occupation',
        path: 'Chemin A*',
        pending: 'en attente',
        cells: 'cellules de 10 cm',
        skip: 'Passer l’intro : défiler, cliquer ou appuyer sur une touche',
      },
      hud: {
        label: 'Instruments du parcours',
        waypoint: 'Étape',
        pose: 'Pose',
        run: 'Distance',
        gaussians: 'Gaussiennes',
        mapAlt: 'Grille d’occupation du bâtiment avec le chemin planifié et la position actuelle',
        jump: 'Aller à une étape',
        planView: 'Vue en plan',
      },
      zones: { lobby: 'Hall', vestibule: 'Vestibule', aist: 'Salle AIST', track: 'Piste de cônes', factory: 'Cellule Usine 4.0', pen: 'Arène Fil Rouge' },
      view: { prefix: 'Vue :', colour: 'couleur', depth: 'profondeur', ellipsoids: 'ellipsoïdes' },
      lens: { depth: 'Loupe : profondeur (L)', ellipsoids: 'Loupe : ellipsoïdes bruts (L)' },
      bearing: 'Cap de la balle',
      perf: {
        title: 'Performances',
        frame: 'Image',
        gpu: 'Temps GPU',
        scale: 'Échelle de rendu',
        level: 'niveau',
        splats: 'Gaussiennes dessinées',
        sort: 'Tri en profondeur',
        long: 'Dernière image longue',
        device: 'GPU',
        none: 'aucune',
        auto: 'Auto',
        script: 'script',
        browser: 'navigateur',
      },
    },

    waypoints: {
      hero: 'Départ',
      aist: 'AIST, données 360°',
      tlse: 'TLSe Racing',
      usine: 'Usine 4.0',
      pfr: 'Projet Fil Rouge',
      work: 'Index des projets',
      contact: 'Contact',
    },

    aist: {
      kicker: 'Stage de recherche, AIST, Tsukuba, Japon — Avril à août 2026.',
      title: 'Génération d’observations de navigation 360° par 3D Gaussian Splatting',
      host: 'Computer Vision Research Team, Artificial Intelligence Research Center (AIRC), AIST.',
      giant: '360°',
      stageTitle: 'La caméra source n’observe qu’environ 12 % de la sphère par pose.',
      text: [
        'Les modèles de navigation visuelle attendent des observations complètes à 360°, alors qu’une scène 3DGS reconstruite depuis une simple vidéo pinhole laisse apparaître des floaters et artefacts hors du champ observé.',
        'ArtiFixer-360 étend ArtiFixer (NVIDIA) avec un rig de 14 vues à 110° ancré dans le monde, une synchronisation par graphe de reprojection (profondeur/occlusions) sur un modèle de diffusion vidéo 14B, et une distillation à géométrie verrouillée sur le cluster ABCI (4 GPU).',
        'L’évaluation sur 154 images selon des critères visuels et temporels sans référence a mis en évidence une dérive géométrique résiduelle après distillation, orientant la suite vers une refonte centrée géométrie.',
      ],
      rawLabel: 'Rendu 3DGRUT brut',
      fixedLabel: 'Après ArtiFixer-360',
      caption: 'Rendu 3DGRUT équirectangulaire brut contre sortie réparée sur un clip d’intérieur de 154 images.',
      stillAlt: 'Panorama 360° d’un salon. À gauche : rendu 3DGRUT brut avec floaters et trous. À droite : sortie réparée.',
      slider: 'Position du séparateur entre le panorama brut et le panorama réparé',
      roomNote: 'La salle 3D autour de vous est construite à partir de ce panorama.',
      figures: {
        rig: {
          value: '14',
          meaning: 'vues de 110° recouvrantes par pose dans un rig ancré dans le monde, débruitées conjointement par un modèle de diffusion vidéo 14B.',
        },
        depth: {
          value: '−27 %',
          meaning: 'd’erreur de recouvrement de profondeur inter-vues (MAE 0,0340 à 0,0247) avant distillation grâce à la synchronisation tenant compte de la profondeur.',
        },
      },
    },

    svlr: {
      title: 'Bancs d’essai SVLR (Franka Panda)',
      text: 'À l’AIST, j’ai également contribué aux bancs d’essai expérimentaux de SVLR (Scalable, Training-Free Visual Language Robotics, CNRS-AIST JRL) sur un bras réel Franka Panda (manipulation de blocs avec mémoire et reconnaissance d’objets déjà vus).',
    },

    tlse: {
      kicker: 'TLSe Racing — Formula Student Driverless (2025–2026).',
      title: 'Simulation, planification et perception pour monoplace autonome',
      marquee: 'Formula Student driverless',
      mine: 'Développement de Path Planning Studio (simulateur cinématique 3D web sous React, Three.js et Google Cloud Run) et conception d’un planificateur hybride combinant RRT et programmation quadratique (QP) pour l’optimisation de courbure et de corde.',
      team: 'Réalisation du simulateur 2D Pygame, du modèle de capteur à champ de vision configurable, du chargeur de pistes CSV typé et du banc d’essai en boucle fermée.',
      also: 'Contribution aux modèles de détection de cônes sous PyTorch ainsi qu’aux modules de traitement d’image et de commande sous ROS, Python et C++.',
      demo: 'Secteur capteur interactif : ajuster la portée et l’ouverture pour filtrer les cônes visibles.',
      range: 'Portée',
      opening: 'Ouverture',
      selected: 'cônes sélectionnés',
    },

    usine: {
      kicker: 'PGE Usine 4.0 — Salle 315 MFJA (2026–2027).',
      title: 'Usine 4.0',
      status: 'En cours',
      text: 'Jumeau numérique et supervision d’une cellule collaborative reconfigurable sous ROS 2 Jazzy et Gazebo Harmonic : orchestrateur L1 PlanSys2/PDDL, sécurité collaborative ISO/TS 15066 et arrêt d’urgence cascadé, robots Yaskawa HC10/HC10DT (ros2_control), Stäubli TX2-60L, TIAGo, navettes Montrac, perception RGB-D ZED 2 (OpenCV) et IHM web React/TypeScript via WebSocket (:9090).',
      note: 'Dépôts publics du projet ci-dessous. La halle 3D de cette scène est une représentation procédurale.',
    },

    pfr: {
      kicker: 'Projet Fil Rouge — Robot mobile autonome (UPSSITECH, 2024–2025).',
      title: 'Un robot mobile piloté via Web Bluetooth',
      mine: 'Conception en équipe de six combinant asservissement Arduino, vision Raspberry Pi, cartographie RPLiDAR ICP, commandes vocales et suivi de balle. J’ai développé l’IHM monopage Web Bluetooth, intégré le flux caméra MJPEG et implémenté la loi de centrage de balle ainsi que le cadencement vocal.',
      team: 'Le semestre précédent, j’ai co-écrit un détecteur de balles par couleur en C11 pur, sans bibliothèque de vision externe.',
      before: 'L’application monopage maintient la liaison Bluetooth entre pilotage manuel, vocal et poursuite visuelle.',
      feedWall: 'Sur le mur :',
      feed: 'Flux caméra en direct du Raspberry Pi avec suivi de balle.',
      hmi: 'Interface mobile Web Bluetooth pilotant le robot.',
      demo: 'Déplacer le pointeur sur la zone : la cible bouge et le robot suit son cap.',
      robotAlt: 'Robot mobile à quatre roues dans son arène de test, à côté du scan RPLiDAR en direct et de la carte SLAM',
    },

    index: {
      title: 'Index des projets',
      text: 'Accès direct aux cinq études de cas.',
      room: 'Voir dans la scène 3D',
      rows: {
        'aist-360-navigation': {
          when: '2026',
          name: 'Stage de recherche AIST — 3DGS 360° & SVLR',
          line: 'Pipeline de diffusion vidéo 14 vues pour données de navigation 360° en 3D Gaussian Splatting, simulation DISCOVERSE/MuJoCo, interface ROS 2 Kachaka et bancs d’essai SVLR sur Franka Panda.',
        },
        'usine-4-0': {
          when: '2026–2027',
          name: 'PGE Usine 4.0 — Salle 315 MFJA',
          line: 'Jumeau numérique et supervision ROS 2 Jazzy + Gazebo Harmonic : orchestrateur PlanSys2/PDDL, sécurité ISO/TS 15066, Yaskawa/Stäubli/TIAGo/Montrac, ZED 2 OpenCV et IHM React/TypeScript.',
        },
        'hackathon-gendarmerie-drones': {
          when: '2026',
          name: 'Hackathon Gendarmerie nationale — Division Drone',
          line: '1re place inter-écoles (devant INSA, ENSEEIHT, ENAC). Outil web d’aide à la décision pour la planification et la coordination multi-drones (React 19, TypeScript, Leaflet).',
        },
        'tlse-racing-driverless': {
          when: '2025–2026',
          name: 'TLSe Racing — Formula Student Driverless',
          line: 'Path Planning Studio (React, Three.js, Cloud Run), planificateur hybride RRT + QP, simulateur 2D Pygame et capteur FOV, détection de cônes PyTorch, modules ROS/Python/C++.',
        },
        'projet-fil-rouge': {
          when: '2024–2025',
          name: 'Projet Fil Rouge — Robot mobile autonome',
          line: 'Équipe de 6 : IHM monopage Web Bluetooth, flux MJPEG, loi de centrage de balle, cadencement vocal (PFR2) et détecteur de balles couleur en C11 pur (PFR).',
        },
      },
    },

    contact: { title: 'Prenons contact.' },
  },

  // ------------------------------------------------------------------ études de cas
  work: {
    'aist-360-navigation': {
      metaTitle: '3D Gaussian Splatting & Navigation 360° | Guilhem Carmouze',
      metaDescription:
        'Stage de recherche à l’AIST (Tsukuba, Japon) : pipeline 3DGS vers vidéo 360° sur cluster ABCI, simulation DISCOVERSE/MuJoCo, interface ROS 2 Kachaka et bancs d’essai SVLR sur Franka Panda.',
      kicker: 'Stage de recherche — AIST, Tsukuba, Japon (avril à août 2026)',
      title: 'Génération d’observations de navigation 360° par 3D Gaussian Splatting',
      outcome:
        'Conception d’un pipeline complet transformant une vidéo pinhole en observations de navigation 360° par 3D Gaussian Splatting et diffusion vidéo multi-vues synchronisée sur cluster ABCI (4 GPU), complété par un simulateur DISCOVERSE/MuJoCo, une interface ROS 2 Humble pour Kachaka et des bancs d’essai SVLR sur Franka Panda.',
      window: { word: '360°', media: 'panoRepaired' },
      meta: {
        role: 'Stagiaire de recherche — auteur principal d’artifixer-360-pipeline (extension 360°), nav_3dgs_pano et KachakaNavigation ; contributeur aux bancs d’essai SVLR (Franka Panda).',
        team: 'Computer Vision Research Team, Artificial Intelligence Research Center (AIRC)',
        period: '15 avril au 21 août 2026',
        organisation: 'AIST — National Institute of Advanced Industrial Science and Technology, Tsukuba, Japon',
        stack: 'Python, PyTorch, 3DGRUT, Splatfacto, COLMAP, DISCOVERSE, MuJoCo, ArtiFixer (diffusion vidéo 14B), ROS 2 Humble, PBS/Singularity (ABCI HPC), pytest',
      },
      lead: {
        kind: 'compare',
        before: 'panoRaw',
        after: 'panoRepaired',
        beforeLabel: 'Rendu 3DGRUT brut',
        afterLabel: 'Sortie réparée',
        alt: 'Panorama équirectangulaire 360° d’un salon comparant le rendu 3DGRUT brut (floaters et trous) à la sortie réparée par ArtiFixer-360.',
        caption:
          'Projection équirectangulaire brute de 3DGRUT (à gauche) face à la sortie réparée sur le clip de 154 images (à droite). Les zones non observées et artefacts sont majoritairement reconstruits tout en préservant les vues d’origine.',
        slider: 'Position du séparateur entre le panorama brut et le panorama réparé',
      },
      summary: {
        problem:
          'Les politiques de navigation visuelle requièrent des panoramas équirectangulaires à 360° avec poses et commandes, alors qu’une scène 3DGS issue d’une vidéo pinhole ne couvre qu’environ 12 % de la sphère par pose.',
        built:
          'Un simulateur panoramique A* sur grille 5 cm (DISCOVERSE/MuJoCo), une interface ROS 2 Humble à 4 nœuds pour Kachaka, et ArtiFixer-360 : rig 14 vues de 110° ancré dans le monde avec synchronisation de profondeur/occlusions et distillation à géométrie verrouillée.',
        result:
          'L’erreur MAE de recouvrement de profondeur inter-vues a chuté de 27 % (0,0340 → 0,0247) avant distillation et la MAE temporelle par flot optique est passée de 0,037 à 0,020 sur l’essai de référence de 117 images (+23 602 lignes, 119 tests).',
      },

      context: [
        {
          kind: 'text',
          body: [
            'D’avril à août 2026, j’ai effectué un stage de recherche de quatre mois en anglais au sein de la Computer Vision Research Team de l’AIRC à l’AIST (Tsukuba, Japon), conclu par un rapport technique de 29 pages.',
            'L’objectif était de produire des observations équirectangulaires à 360° cohérentes (associées aux poses et commandes de vitesse) pour la navigation visuelle, à partir de scènes reconstruites en 3D Gaussian Splatting (3DGS) depuis une simple vidéo pinhole.',
            'La difficulté principale vient de la couverture sphérique : la caméra source n’observe que 12,06 % de la sphère par pose (champ de vision 93,72° × 60,93°), exposant fortement les artefacts 3DGS (aiguilles, floaters) dès que l’on s’écarte de la trajectoire d’origine.',
          ],
        },
        {
          kind: 'media',
          media: 'aistOutput',
          alt: 'Panorama équirectangulaire 360° d’un couloir d’intérieur produit par le pipeline.',
          caption: 'Exemple d’image équirectangulaire 360° générée par le pipeline à partir d’une vidéo pinhole d’intérieur.',
        },
      ],

      built: [
        {
          kind: 'steps',
          items: [
            {
              tag: 'Phase 1 — Mai',
              title: 'Navigation et rendu panoramique sous DISCOVERSE / MuJoCo',
              body: 'Implémentation d’une grille d’occupation à 5 cm, d’une planification A*, d’un suivi de points de passage et d’un rendu équirectangulaire 4096 × 2048 par cubemap recouvrante à 6 vues de 96° avec fondu progressif, journalisant poses, caps et commandes de vitesse.',
              note: 'Environnement de simulation s’appuyant sur les poses vérité terrain du simulateur et une scène .ply fournie.',
              repo: 'nav_3dgs_pano',
              repoNote: '~4 000 lignes de Python',
            },
            {
              tag: 'Phase 2 — Mai',
              title: 'Base de référence de reconstruction 3DGS depuis vidéo pinhole',
              body: 'Évaluation COLMAP + Splatfacto sur séparation 70/30 atteignant 26,08 dB PSNR / 0,91 SSIM à 30 000 itérations, puis 28,69 dB / 0,94 à 60 000 itérations.',
            },
            {
              tag: 'Phase 3 — Juin',
              title: 'Critères de couverture & interface ROS 2 Humble pour Kachaka',
              body: 'Comparaison d’approches de reconstruction et de génération de monde selon la couverture 360° et MEt3R p90. En parallèle, développement d’une interface ROS 2 Humble à 4 nœuds pour le robot mobile Kachaka (relais image, modèle, émetteur, exécuteur) avec rejet d’images périmées à 0,5 s, bridage à 0,2 m/s et 0,5 rad/s, chien de garde à 20 Hz, mode dry-run et wrapper typé sur kachaka-api gRPC.',
              note: 'Sur la branche main, l’inférence du modèle reste découplée de l’exécuteur pour valider les garde-fous de sécurité indépendamment.',
              repo: 'KachakaNavigation',
              repoNote: '~3 600 lignes + tests',
            },
            {
              tag: 'Phase 4 — Juillet',
              title: 'Diagnostic des coutures lors de la réparation face par face',
              body: 'L’application de NVIDIA ArtiFixer indépendamment sur chaque face de cubemap a fait grimper le taux d’échec aux coutures de 0,34 à 0,83, démontrant la nécessité d’une synchronisation conjointe des vues.',
            },
            {
              tag: 'Phase 5 — Août',
              title: 'ArtiFixer-360 : diffusion multi-vues conjointe & distillation verrouillée',
              body: 'Conception d’un rig ancré dans le monde de 14 vues recouvrantes à 110° partageant le centre optique réel. Durant le débruitage par le modèle de diffusion vidéo 14B de NVIDIA, les 14 flux sont synchronisés via un graphe de reprojection tenant compte de la profondeur et des occlusions, puis redistillés dans la scène 3DGRUT à géométrie verrouillée avant assemblage équirectangulaire.',
              note: 'Dérivé sous licence Apache-2.0 de NVIDIA nv-tlabs/ArtiFixer, exécuté sur nœuds 4 GPU du cluster HPC ABCI (PBS/Singularity).',
              repo: 'artifixer-360-pipeline',
              repoNote: '+23 602 / −630 lignes sur 145 fichiers, 119 tests',
            },
            {
              tag: 'Contribution parallèle',
              title: 'Bancs d’essai SVLR sur robot réel (Franka Panda)',
              body: 'Contribution aux expérimentations de référence de SVLR (Scalable, Training-Free Visual Language Robotics, CNRS-AIST JRL) sur un bras réel Franka Panda (manipulation de blocs avec mémoire et reconnaissance d’objets déjà vus).',
            },
          ],
        },
        {
          kind: 'pipeline',
          title: 'Architecture d’ArtiFixer-360',
          legend: { mine: 'Ajouté ou étendu dans artifixer-360-pipeline', upstream: 'Composants amont NVIDIA & E/S' },
          loopLabel: 'Rendu → débruitage conjoint 14 vues → distillation à géométrie verrouillée dans 3DGRUT',
          caption:
            'COLMAP, 3DGRUT et le modèle de diffusion 14B proviennent d’ArtiFixer amont. La génération du rig, le graphe de reprojection par profondeur, les verrous de distillation, l’assemblage ERP, les jobs HPC ABCI et les critères sans référence ont été développés pendant le stage.',
          nodes: [
            { label: 'Vidéo pinhole', mine: false },
            { label: 'Poses COLMAP', mine: false },
            { label: 'Scène 3DGS partagée', detail: '3DGRUT', mine: false },
            { label: 'Rig ancré dans le monde', detail: '14 vues recouvrantes à 110°, centres caméra réels', mine: true, loop: true },
            { label: 'Synchronisation de diffusion', detail: '14 flux, fenêtres 77 images, graphe profondeur/occlusions', mine: true, loop: true },
            { label: 'Distillation verrouillée', detail: 'mise à jour d’apparence à géométrie figée', mine: true, loop: true },
            { label: 'Assembleur Frustum → ERP', detail: 'génération du panorama 360°', mine: true },
            { label: 'Vidéo ERP 360°', mine: false },
            { label: 'Critères sans référence', detail: 'recouvrement profondeur, flot optique, couture, contours', mine: true },
          ],
        },
        {
          kind: 'media',
          media: 'aistRigCoverage',
          wide: true,
          alt: 'Cartes équirectangulaires de couverture du rig à 14 vues (2 à 5 vues par direction, moyenne 3,27) comparées à l’empreinte pinhole de 12,06 %.',
          caption:
            'Couverture sphérique du rig à 14 vues : chaque direction est observée par 2 à 5 vues (moyenne 3,27), face au contour jaune d’une pose pinhole unique (12,06 %).',
        },
      ],

      results: [
        {
          kind: 'figures',
          items: [
            {
              value: '−27 %',
              meaning: 'd’erreur MAE de recouvrement de profondeur inter-vues avant distillation (0,0340 → 0,0247) grâce à la synchronisation tenant compte de la profondeur.',
            },
            {
              from: '0,037',
              value: '0,020',
              meaning: 'MAE de recalage temporel par flot optique (rendus bruts contre sortie) sur l’essai de référence de 117 images (14 vues, 1 638 rendus, ~20 min sur 4 GPU ABCI).',
            },
          ],
        },
        {
          kind: 'table',
          caption: 'Mesures issues des exécutions sur nœuds 4 GPU du cluster ABCI. Plus bas est mieux pour les erreurs ; plus haut est mieux pour PSNR, SSIM et conservation des contours.',
          head: ['Métrique', 'Valeur', 'Lecture'],
          rows: [
            ['MAE recouvrement de profondeur inter-vues (avant distillation)', '0,0340 → 0,0247', 'La synchronisation améliore la cohérence géométrique entre les 14 pseudo-vues réparées.'],
            ['MAE temporelle après distillation (référence vs profondeur+boucle)', '0,0233 contre 0,0258', 'Montre que le gain inter-vues ne se conserve pas intégralement lors de la distillation.'],
            ['Essai de référence 117 images : MAE temporelle', '0,037 → 0,020', 'Forte stabilisation temporelle, associée à une conservation médiane des contours de 0,49.'],
            ['Base COLMAP + Splatfacto (séparation 70/30)', '26,08 dB / 0,91 (30k) → 28,69 dB / 0,94 (60k)', 'Référence PSNR / SSIM de l’étape de reconstruction initiale.'],
            ['Delta de code & suite de tests', '+23 602 / −630 lignes · 119 tests', '145 fichiers modifiés/créés (121 nouveaux), plus +506 / −74 lignes sur 3DGRUT-ArtiFixer.'],
          ],
        },
        {
          kind: 'media',
          media: 'aistDistill',
          alt: 'Comparaison côte à côte d’un couloir entre la distillation standard d’ArtiFixer-360 et la variante profondeur plus boucle.',
          caption:
            'Comparaison qualitative entre branches de distillation (standard vs profondeur+boucle) permettant de diagnostiquer la dérive structurelle résiduelle.',
        },
      ],

      failed: [
        {
          kind: 'list',
          items: [
            { title: 'Refonte centrée géométrie guidée par l’évaluation.', text: 'L’analyse de l’essai complet de 154 images selon des métriques visuelles et temporelles sans référence a confirmé qu’un consensus imposé uniquement pendant la diffusion ne suffit pas à préserver la géométrie après distillation, orientant la suite vers une approche géométrie-d’abord.' },
            { title: 'Rejet de la réparation indépendante par face.', text: 'Traiter les faces du cube séparément a porté le taux d’échec aux coutures de 0,34 à 0,83, justifiant le passage au rig conjoint de 14 vues.' },
            { title: 'Périmètre simulation vs matériel réel.', text: 'nav_3dgs_pano évalue la navigation A* sous DISCOVERSE/MuJoCo ; sur KachakaNavigation, l’inférence reste découplée sur main afin de valider le chien de garde à 20 Hz et le wrapper gRPC indépendamment.' },
            { title: 'Correction de parité d’assemblage.', text: 'Une inversion miroir gauche-droite dans l’assembleur de cubemap de mai a été identifiée et corrigée via des tests synthétiques confrontés au moteur de rendu natif de MuJoCo.' },
          ],
        },
      ],

      credits: [
        {
          kind: 'list',
          items: [
            { text: 'artifixer-360-pipeline est un dérivé sous licence Apache-2.0 de NVIDIA ArtiFixer (nv-tlabs/ArtiFixer) et 3DGRUT ; calculs exécutés sur nœuds 4 GPU du cluster ABCI.' },
            { text: 'La simulation de phase 1 s’appuie sur DISCOVERSE et MuJoCo avec une scène fournie par l’équipe d’accueil.' },
            { text: 'SVLR (CNRS-AIST JRL) : contribution strictement limitée aux bancs d’essai sur robot réel Franka Panda.' },
          ],
        },
      ],

      links: [
        { label: 'artifixer-360-pipeline (réparation 360° & distillation)', href: 'https://github.com/guilhem0908/artifixer-360-pipeline' },
        { label: 'nav_3dgs_pano (navigation DISCOVERSE/MuJoCo & ERP)', href: 'https://github.com/guilhem0908/nav_3dgs_pano' },
        { label: 'KachakaNavigation (interface ROS 2 Humble)', href: 'https://github.com/guilhem0908/KachakaNavigation' },
        { label: 'Rapport de stage — 29 pages (PDF, anglais)', href: 'https://github.com/guilhem0908/artifixer-360-pipeline/blob/main/docs/assets/readme/Rapport_de_stage_2026_CARMOUZE_Guilhem.pdf' },
      ],
    },

    // ------------------------------------------------------------------ Usine 4.0
    'usine-4-0': {
      metaTitle: 'PGE Usine 4.0 — Jumeau numérique Salle 315 MFJA | Guilhem Carmouze',
      metaDescription:
        'Projet de Grande Envergure (UPSSITECH 5A) : jumeau numérique et supervision ROS 2 Jazzy + Gazebo Harmonic de la cellule collaborative Salle 315 MFJA, orchestrateur PlanSys2/PDDL, sécurité ISO/TS 15066, Yaskawa/Stäubli/TIAGo/Montrac, ZED 2 OpenCV et IHM React/TypeScript.',
      kicker: 'Projet Industriel de Fin d’Études (PGE) — UPSSITECH 5A, 2026–2027 (en cours)',
      title: 'Usine 4.0 — Jumeau numérique et supervision d’une cellule collaborative',
      outcome:
        'Jumeau numérique multi-robots et architecture de supervision de la cellule collaborative Salle 315 MFJA sous ROS 2 Jazzy et Gazebo Harmonic : orchestrateur L1 PlanSys2/PDDL, sécurité ISO/TS 15066, perception RGB-D ZED 2 et IHM web React/TypeScript sur WebSocket.',
      meta: {
        role: 'Ingénieur robotique & logiciel (projet de promotion UPSSITECH 5A — orchestration L1, intégration simulation, sécurité & IHM de supervision).',
        team: 'Promotion 5A SRI (Lots L1 à L8).',
        period: '2026–2027 (en cours)',
        organisation: 'UPSSITECH, Université de Toulouse — Salle 315 (cellule collaborative MFJA)',
        stack: 'ROS 2 Jazzy, Gazebo Harmonic, PlanSys2 / PDDL, ISO/TS 15066, ros2_control, Yaskawa HC10/HC10DT, Stäubli TX2-60L, TIAGo, Montrac, ZED 2 (OpenCV), React, TypeScript, WebSocket (:9090)',
      },
      lead: {
        kind: 'media',
        media: 'usineIhm',
        alt: 'IHM de supervision React/TypeScript de la cellule collaborative Salle 315 montrant les postes, les boucles Montrac, le transfert TIAGo, les flux caméras, les ordres et l’arrêt d’urgence.',
        caption:
          'IHM de supervision en direct (React / TypeScript sur WebSocket :9090) affichant la topologie cellule, la séquence de production, les retours ZED 2 et l’arrêt d’urgence.',
      },
      summary: {
        problem:
          'Orchestrer des bras industriels, des cobots, des navettes Montrac et un manipulateur mobile TIAGo au sein d’une cellule partagée accessible aux opérateurs, avec des garanties déterministes de sécurité.',
        built:
          'Un jumeau numérique complet ROS 2 Jazzy + Gazebo Harmonic couplé à un orchestrateur L1 PlanSys2/PDDL, un superviseur de sécurité ISO/TS 15066 avec arrêt d’urgence cascadé, le contrôle qualité ZED 2 OpenCV et une IHM bidirectionnelle React/TypeScript.',
        result:
          'Enchaînement automatisé de bout en bout (Poste A → transfert TIAGo → Poste B → inspection ZED 2 → reprise Stäubli) connecté en direct à l’IHM React via rosbridge WebSocket (:9090).',
      },

      context: [
        {
          kind: 'text',
          body: [
            'Le Projet de Grande Envergure (PGE) constitue le projet industriel de synthèse de 5e année du cursus Systèmes Robotiques et Interactifs (SRI) à l’UPSSITECH. Déployé sur la plateforme MFJA Salle 315, il porte sur une cellule de production collaborative et reconfigurable.',
            'La cellule réunit plusieurs classes d’équipements : deux cobots 6 axes Yaskawa (HC10DT au Poste A et HC10 au Poste B via ros2_control / MotoROS2), un robot industriel Stäubli TX2-60L dédié à la reprise des pièces défectueuses, deux boucles Montrac indépendantes, un robot mobile TIAGo assurant le transfert inter-blocs dans un couloir partagé, et des caméras RGB-D ZED 2 pour le contrôle qualité.',
          ],
        },
        {
          kind: 'media',
          media: 'usineCelluleJ1',
          wide: true,
          alt: 'Synoptique temps réel de l’IHM Salle 315 MFJA connectée à ROS 2 et Gazebo Harmonic montrant la Zone A (Yaskawa HC10DT, Montrac A), TIAGo, la Zone B (Yaskawa HC10, Montrac B, Stäubli TX2), le chien de garde et la séquence J1.',
          caption:
            'Synoptique temps réel connecté à Gazebo Harmonic via ROS 2 : postes Yaskawa HC10DT / HC10, navettes Montrac A/B, couloir TIAGo, chien de garde (26 ms) et journal de séquence J1.',
        },
      ],

      built: [
        {
          kind: 'steps',
          items: [
            {
              tag: 'Orchestration L1',
              title: 'Superviseur de mission PlanSys2 / PDDL & pont WebSocket',
              body: 'Conception du nœud orchestrateur L1 (mfja_orchestrator) modélisant les états et transitions de la cellule en PDDL (salle315_domain.pddl) avec repli déterministe intégré et serveur WebSocket bidirectionnel compatible rosbridge sur le port 9090.',
              repo: 'usine40-ihm',
              repoNote: 'IHM React/TypeScript + orchestrateur L1',
            },
            {
              tag: 'Sécurité',
              title: 'Surveillance collaborative ISO/TS 15066 & arrêt d’urgence cascadé',
              body: 'Intégration des zones de surveillance vitesse et séparation (SSM) autour de TIAGo et des postes collaboratifs, associées à un arrêt d’urgence cascadé matériel/logiciel (verrouillage FAULT_LOCKED, surveillance chien de garde et réarmement explicite).',
            },
            {
              tag: 'Cellule & Robotique',
              title: 'Intégration ROS 2 Jazzy + Gazebo Harmonic de l’ensemble des lots',
              body: 'Unification du jumeau MFJA avec les interfaces ros2_control des bras Yaskawa HC10/HC10DT, les trajectoires de reprise Stäubli TX2-60L, les navettes Montrac, la navigation de TIAGo et l’inspection visuelle OpenCV sur flux ZED 2.',
              repo: 'usine40-bis',
              repoNote: 'Espace de travail ROS 2 Jazzy + Gazebo Harmonic & vérification E2E',
            },
          ],
        },
        {
          kind: 'pipeline',
          title: 'Boucle de supervision et d’exécution de la cellule',
          legend: { mine: 'Orchestration, sécurité & intégration IHM', upstream: 'Interfaces équipements simulés/réels' },
          loopLabel: 'Surveillance sécurité à 5 Hz & télémétrie bidirectionnelle continue sur WebSocket (:9090)',
          caption:
            'Flux de données séparant la planification PDDL et le contrôle de sécurité ISO/TS 15066 sous ROS 2 Jazzy de l’interface opérateur React/TypeScript.',
          nodes: [
            { label: 'IHM React / TypeScript', detail: 'Ordres de production, synoptique, flux ZED, arrêt d’urgence (:5173 / :8080)', mine: true },
            { label: 'Pont WebSocket (:9090)', detail: 'Commandes JSON bidirectionnelles & télémétrie', mine: true, loop: true },
            { label: 'Orchestrateur L1 (PlanSys2 / PDDL)', detail: 'Planification de tâches, préconditions, séquencement', mine: true, loop: true },
            { label: 'Superviseur sécurité (ISO/TS 15066)', detail: 'Zones SSM, chien de garde & verrouillage FAULT_LOCKED', mine: true, loop: true },
            { label: 'ROS 2 Jazzy / Gazebo Harmonic', detail: 'HC10/HC10DT (ros2_control), Stäubli TX2-60L, TIAGo, Montrac, ZED 2', mine: false, loop: true },
          ],
        },
      ],

      results: [
        {
          kind: 'list',
          items: [
            { title: 'Scénario automatisé bout en bout.', text: 'Production nominale J1, transfert TIAGo A→B, contrôle qualité ZED 2 OpenCV, reprise Stäubli TX2, ralentissement/arrêt ISO/TS 15066 et reprise sur défaut chien de garde/arrêt d’urgence s’exécutent en continu sous Gazebo Harmonic (scripts/run_e2e_demo.py).' },
            { title: 'Reproductibilité & tests hors ligne.', text: 'Scripts de compilation colcon, suite de tests pytest couvrant l’orchestrateur et la sécurité, et mode démo autonome permettant de parcourir l’IHM sans stack ROS 2 active.' },
          ],
        },
      ],

      failed: [
        {
          kind: 'list',
          items: [
            { title: 'Validation matérielle en cours.', text: 'Dans le cadre de ce PGE 2026–2027 en cours, le transfert sim-to-real complet sur le pont MotoROS2 Yaskawa, l’automate Montrac et le robot TIAGo physique se poursuit en Salle 315.' },
          ],
        },
      ],

      credits: [
        {
          kind: 'list',
          items: [
            { text: 'Développé collectivement par la promotion UPSSITECH 5A SRI à partir du modèle Gazebo amont mfja_3rd_floor_gz et des paquets ros_yaskawa_hc10.' },
          ],
        },
      ],

      links: [
        { label: '5A-SRI-PGE-USINE4-0-2026/bis (cellule ROS 2 Jazzy + Gazebo Harmonic)', href: 'https://github.com/5A-SRI-PGE-USINE4-0-2026/bis' },
        { label: '5A-SRI-PGE-USINE4-0-2026/ihm-orchestrateur (orchestrateur L1 & IHM React/TS)', href: 'https://github.com/5A-SRI-PGE-USINE4-0-2026/ihm-orchestrateur' },
      ],
    },

    // --------------------------------------------------- Hackathon Gendarmerie nationale
    'hackathon-gendarmerie-drones': {
      metaTitle: 'Division Drone — Planification Multi-Drones | Guilhem Carmouze',
      metaDescription:
        '1re place inter-écoles (Hackathon Gendarmerie nationale, devant INSA, ENSEEIHT, ENAC) : outil web d’aide à la décision pour la planification et la coordination multi-drones (React 19, TypeScript, Leaflet).',
      kicker: 'Hackathon Gendarmerie nationale — Division Drone (1re place inter-écoles)',
      title: 'Planification et coordination opérationnelle multi-drones',
      outcome:
        'Outil web d’aide à la décision pour la planification et la coordination d’opérations multi-drones (React 19, TypeScript, Leaflet, IGN, Open-Meteo). Classé 1er au concours inter-écoles devant l’INSA, l’ENSEEIHT et l’ENAC.',
      meta: {
        role: 'Conception système et moteurs déterministes de planification et de coordination multi-drones (TypeScript).',
        team: 'Équipe UPSSITECH (concours inter-écoles face à l’INSA, l’ENSEEIHT et l’ENAC).',
        period: '2026',
        organisation: 'Gendarmerie nationale — cas d’usage Division Drone',
        stack: 'React 19, TypeScript, Vite, Leaflet, OpenStreetMap, orthophotos IGN, API Open-Meteo',
      },
      lead: {
        kind: 'media',
        media: 'hackathonOps',
        alt: 'Vue de conduite opérationnelle de Division Drone montrant une zone d’opération, une zone prioritaire orange, des drones et télépilotes (D1, D2, T1, T2) et les secteurs de couverture découpés sur Leaflet.',
        caption:
          'Vue de conduite opérationnelle (prototype web en ligne) : secteurs de couverture découpés sur la zone d’opération, pondération prioritaire, position des télépilotes et métriques temps réel.',
      },
      summary: {
        problem:
          'Fournir aux opérateurs un outil rapide et explicable pour dimensionner un dispositif multi-drones sous contraintes météo et zones prioritaires, puis reconfigurer la couverture en direct lors d’aléas.',
        built:
          'Une application web React 19 / TypeScript séparant strictement les moteurs géométriques, de planification gloutonne et de gestion des conflits de la carte interactive Leaflet / IGN.',
        result:
          '1re place du hackathon inter-écoles (UPSSITECH devant INSA, ENSEEIHT, ENAC), avec ciblage déterministe de couverture (98 % globale / 99 % prioritaire) et import/export JSON.',
      },

      context: [
        {
          kind: 'text',
          body: [
            'Développé autour d’un cas d’usage opérationnel proposé par la Division Drone de la Gendarmerie nationale, le prototype couvre deux étapes : le dimensionnement avant mission et la conduite opérationnelle simulée.',
            'Afin de garantir des calculs déterministes et testables indépendamment du rendu cartographique, l’architecture isole des moteurs TypeScript purs (src/engines/) de l’interface React et des couches Leaflet.',
          ],
        },
        {
          kind: 'media',
          media: 'hackathonHome',
          wide: true,
          alt: 'Écran d’accueil de Division Drone proposant l’accès Planificateur de mission et Conduite d’opération.',
          caption: 'Accueil séparant la phase de planification (dessin des zones, météo, dimensionnement) de la conduite opérationnelle (reprise JSON et mise à jour de flotte).',
        },
      ],

      built: [
        {
          kind: 'steps',
          items: [
            {
              tag: 'Moteur de planification',
              title: 'Heuristique gloutonne de couverture & allocation d’altitudes',
              body: 'Échantillonnage du polygone d’opération sur grille métrique (projection équirectangulaire locale, pondération 4× des zones prioritaires), sélection gloutonne des placements maximisant la couverture utile tout en pénalisant les chevauchements, puis affectation des modèles et altitudes sous séparation verticale (30 m par défaut).',
              repo: 'hackathon-drones',
              repoNote: 'src/engines/planning/ & src/engines/geometry/',
            },
            {
              tag: 'Moteur de conduite',
              title: 'Recalcul dynamique, détection de conflits & procédures d’urgence',
              body: 'Recalcul immédiat des polygones de couverture découpés (coveragePolygons), des conflits de séparation ou de recouvrement et d’une réorganisation locale limitée lors du déplacement de drones/télépilotes, de l’indisponibilité d’une unité ou du déclenchement retour base / atterrissage d’urgence.',
              repo: 'hackathon-drones',
              repoNote: 'src/engines/operations/',
            },
            {
              tag: 'Cartographie & contexte',
              title: 'Orthophotos IGN, contraintes Open-Meteo & format JSON',
              body: 'Intégration Leaflet avec fonds OpenStreetMap et orthophotos IGN, géocodage d’adresse, filtrage météo Open-Meteo (contraintes pluie/nuit) et import/export de mission versionné (schemaVersion 1.0).',
            },
          ],
        },
      ],

      results: [
        {
          kind: 'list',
          items: [
            { title: '1re place inter-écoles.', text: 'Classé premier par le jury devant les équipes de l’INSA, de l’ENSEEIHT et de l’ENAC.' },
            { title: 'Exécution déterministe côté navigateur.', text: 'Aucun serveur métier requis : planification, découpage vectoriel, métriques de chevauchement et détection de conflits s’exécutent dans le navigateur avec tests unitaires sur les moteurs.' },
          ],
        },
      ],

      failed: [
        {
          kind: 'list',
          items: [
            { title: 'Prototype d’aide à la décision uniquement.', text: 'Les couvertures reposent sur des approximations géométriques en projection locale plane, sans modèle numérique de terrain, propagation radio, télémétrie réelle ni valeur d’autorisation réglementaire de vol.' },
          ],
        },
      ],

      credits: [
        {
          kind: 'list',
          items: [
            { text: 'Développé par l’équipe UPSSITECH lors du hackathon Gendarmerie nationale — Division Drone ; dépôt forké depuis le projet d’équipe.' },
            { text: 'Données cartographiques et météo : OpenStreetMap, IGN et Open-Meteo.' },
          ],
        },
      ],

      links: [
        { label: 'hackathon-gendarmerie-drones (dépôt forké)', href: 'https://github.com/guilhem0908/hackathon-gendarmerie-drones' },
        { label: 'Prototype web en ligne (drone-planning.vercel.app)', href: 'https://drone-planning.vercel.app' },
      ],
    },

    // ---------------------------------------------------------------- TLSe Racing
    'tlse-racing-driverless': {
      metaTitle: 'TLSe Racing Driverless — Planification & Simulation | Guilhem Carmouze',
      metaDescription:
        'Formula Student Driverless (TLSe Racing, 2025–2026) : Path Planning Studio (React, Three.js, Cloud Run), planificateur hybride RRT + QP, simulateur 2D Pygame & boucle fermée, détection PyTorch et modules ROS/Python/C++.',
      kicker: 'TLSe Racing — Formula Student Driverless (2025–2026)',
      title: 'Simulation, planification hybride RRT + QP et perception driverless',
      outcome:
        'Développement de Path Planning Studio (simulateur cinématique 3D web sous React, Three.js et Google Cloud Run), conception d’un planificateur hybride RRT + programmation quadratique (QP) pour l’optimisation de courbure et de corde, réalisation du simulateur 2D Pygame et de son capteur FOV, ainsi que des contributions en détection PyTorch et modules ROS/Python/C++.',
      meta: {
        role: 'Ingénieur logiciel & simulation driverless — Path Planning Studio, planificateur hybride RRT + QP, simulateur 2D / capteur FOV / banc en boucle fermée, perception PyTorch & modules ROS.',
        team: 'Sous-équipe driverless de TLSe Racing.',
        period: 'Saison 2025–2026',
        organisation: 'TLSe Racing, équipe Formula Student (Toulouse)',
        stack: 'React, Three.js, Google Cloud Run, Python, Pygame, PyTorch, ROS, C++, NumPy, SciPy, pytest',
      },
      videoAnchor: 'lead',
      lead: {
        kind: 'media',
        media: 'tlseClosedLoop',
        alt: 'Deux vues du simulateur 2D en boucle fermée sur piste de cônes : piste complète à gauche et secteur du capteur centré sur la voiture à droite.',
        caption:
          'Simulation 2D en boucle fermée sur la piste belgium (portée 4 m, champ de vision 100°, vitesse ×2) : cônes estompés non encore vus, cônes en couleur mémorisés, cônes cerclés dans le secteur capteur actif et ligne centrale rouge issue des paires.',
      },
      summary: {
        problem:
          'Doter l’équipe driverless d’outils de simulation 2D/3D et de planification permettant de tester l’appariement de cônes, le lissage de trajectoire et la boucle de commande avant roulage sur véhicule.',
        built:
          'Path Planning Studio (simulateur 3D web React/Three.js sur Cloud Run), un planificateur hybride RRT + QP, le simulateur 2D Pygame avec capteur FOV et banc en boucle fermée, ainsi que la détection de cônes PyTorch et des modules ROS/Python/C++.',
        result:
          'La boucle fermée valide 3 tours sur chacune des 4 pistes fournies (0 cône touché sur 3 pistes), complétée par un banc d’essai de 78 exécutions sur 26 circuits de cônes.',
      },

      context: [
        {
          kind: 'text',
          body: [
            'Au cours de la saison 2025–2026 au sein de l’équipe driverless de TLSe Racing (Formula Student), j’ai travaillé de bout en bout sur la simulation, la planification de trajectoire, la perception et la commande.',
            'Pour accélérer la validation algorithmique hors piste, j’ai développé un studio cinématique 3D dans le navigateur (Path Planning Studio) ainsi que des simulateurs Python/Pygame légers (TLSe_Racing_Driverless et PathPlanning), parallèlement aux briques de détection de cônes PyTorch et modules ROS/Python/C++.',
          ],
        },
      ],

      built: [
        {
          kind: 'steps',
          items: [
            {
              tag: 'Simulateur 3D Web',
              title: 'Path Planning Studio (React, Three.js, Google Cloud Run)',
              body: 'Développement d’un simulateur cinématique 3D web permettant d’inspecter des circuits de cônes, régler les paramètres en direct et visualiser les trajectoires planifiées dans le navigateur, déployé sur Google Cloud Run.',
            },
            {
              tag: 'Planification',
              title: 'Planificateur hybride RRT + Programmation Quadratique (QP)',
              body: 'Conception d’un planificateur à deux étages combinant l’exploration par arbre aléatoire (RRT) pour extraire un corridor praticable et l’optimisation par programmation quadratique (QP) pour lisser la courbure et optimiser le passage à la corde.',
              repo: 'PathPlanning',
              repoNote: 'banc de planification hors ligne & 26 circuits',
            },
            {
              tag: 'Simulation 2D & Boucle fermée',
              title: 'Simulateur Pygame, modèle capteur FOV & banc d’essai',
              body: 'Réalisation du simulateur 2D Pygame, de la caméra ajustée à la piste, du chargeur CSV typé et du capteur à champ de vision configurable (TLSe_Racing_Driverless), puis d’un contrôleur en boucle fermée à 20 ms (mémoire de cônes, appariement par graphe de Gabriel, poursuite pure, modèle bicyclette cinématique et arbitre).',
              repo: 'TLSe_Racing_Driverless',
              repoNote: 'simulateur 2D, closed_loop/, scripts/, tests/',
            },
            {
              tag: 'Perception & Véhicule',
              title: 'Détection de cônes PyTorch & modules ROS / Python / C++',
              body: 'Contribution aux modèles de détection de cônes par vision sous PyTorch et aux modules de traitement d’image et de commande sous ROS, Python et C++.',
            },
          ],
        },
        {
          kind: 'pipeline',
          title: 'Cycle de simulation en boucle fermée (pas de 20 ms)',
          legend: { mine: 'Chaîne simulation & boucle fermée', upstream: 'Données piste CSV' },
          loopLabel: 'Détection capteur → mémoire → portes Gabriel → poursuite pure & profil vitesse → bicyclette cinématique',
          caption:
            'Banc déterministe vérifiant le couplage perception-commande sous portée limitée, champ de vision étroit et bruit de détection injecté.',
          nodes: [
            { label: 'CSV de la piste', detail: 'carte lue uniquement par le capteur et l’arbitre', mine: false },
            { label: 'Modèle capteur FOV', detail: 'portée et angle d’ouverture configurables', mine: true, loop: true },
            { label: 'Mémoire des cônes', detail: 'fusion 0,5 m, validation 3 vues, oubli à 6 s', mine: true, loop: true },
            { label: 'Portes (graphe de Gabriel)', detail: 'paires bleu/jaune (2 m–6,5 m) & repli unilatéral', mine: true, loop: true },
            { label: 'Poursuite pure & vitesse', detail: 'anticipation 2 m–5 m, limite d’accélération latérale', mine: true, loop: true },
            { label: 'Modèle bicyclette', detail: 'limites de braquage et d’accélération', mine: true, loop: true },
            { label: 'Arbitre', detail: 'chronomètre, contacts cônes, sortie de piste', mine: true },
          ],
        },
        {
          kind: 'media',
          media: 'tlsePlanners',
          wide: true,
          alt: 'Lecture côte à côte des planificateurs midpoint, rrt et rrt-lsq sur small_track.',
          caption:
            'Comparaison des trois planificateurs de PathPlanning sur small_track (vitesse constante) : midpoint (104 m), rrt (102 m) et rrt-lsq (100 m).',
        },
      ],

      results: [
        {
          kind: 'figures',
          items: [
            {
              value: '4 / 4',
              meaning:
                'pistes parcourues sur 3 tours valides avec le capteur par défaut 4 m / 100° (0 cône touché sur 3 pistes ; ≥95 % des portes franchies).',
            },
            {
              from: '25,3',
              value: '19,5',
              unit: 's',
              meaning:
                'Meilleur tour simulé sur belgium lorsque la portée capteur passe de 4 m (100°) à 12 m (120°) sous modèle bicyclette cinématique.',
            },
          ],
        },
        {
          kind: 'table',
          caption: 'Bancs en boucle fermée (32 essais de 3 tours, graines déterministes) et planificateurs hors ligne (78 essais sur 26 cartes CSV).',
          head: ['Mesure', 'Valeur', 'Analyse'],
          rows: [
            ['Capteur par défaut 4 m / 100° (4 pistes)', '3 / 3 tours valides partout', '0 cône touché sur belgium, peanut, small_track ; 11/tour sur la piste à épingles.'],
            ['Temps au tour sur belgium (4 m/100°, 8 m/120°, 12 m/120°)', '25,28 s → 20,32 s → 19,54 s', 'Une portée accrue autorise une vitesse plus élevée sous contrainte d’accélération latérale.'],
            ['Ablation sans repli unilatéral (4 m / 100°)', 'Sortie sur 4 / 4 pistes', 'Perte de piste entre 8 s et 32 s : le repli unilatéral est critique en virage serré.'],
            ['Bruit de détection (0,1 m vs 0,2 m par axe)', '0 perdue → 2 perdues', 'La mémoire lisse 0,1 m de gigue ; 0,2 m dégrade belgium et les épingles.'],
            ['Temps médian PathPlanning (midpoint, rrt, rrt-lsq)', '63 ms, 27,7 s, 34,1 s', '78 exécutions sur 26 pistes de cônes.'],
          ],
        },
        {
          kind: 'media',
          media: 'tlseLaps',
          wide: true,
          alt: 'Quatre tracés 2D (belgium, peanut, small_track, piste à épingles) montrant les trajectoires et cônes touchés.',
          caption:
            'Trajectoires en boucle fermée sur les quatre pistes fournies ; les cercles blancs repèrent les cônes touchés dans les épingles sous le rayon de braquage minimal.',
        },
      ],

      failed: [
        {
          kind: 'list',
          items: [
            { title: 'Épingles serrées contre suivi strict de ligne centrale.', text: 'Sur la piste à épingles, le rayon de la ligne médiane descend à 2,13 m sous le rayon minimal de braquage de 2,65 m du modèle simulé, entraînant 11 contacts par tour sans coupe à la corde sur toute la largeur.' },
            { title: 'Marge d’obstacle RRT* sur portes étroites.', text: 'Dans le banc hors ligne PathPlanning, un disque d’obstacle de 1,2 m par cône obstrue les portes inférieures à 2,4 m (23 pistes sur 26), motivant précisément la relaxation QP centrée corde.' },
            { title: 'Hypothèses de simulation 2D.', text: 'Le simulateur Pygame suppose une pose exacte, une visibilité géométrique sans occlusion et une bicyclette sans modèle de pneus : il valide l’algorithmique, sans prédire des chronos sur piste.' },
          ],
        },
        {
          kind: 'media',
          media: 'tlsePlannerFigure',
          wide: true,
          alt: 'Grille comparant midpoint, rrt et rrt-lsq sur small_track, peanut et Zandvoort_cones.',
          caption:
            'Trajectoires des planificateurs hors ligne sur small_track, peanut et Zandvoort_cones illustrant la contrainte d’étroitesse des portes pour RRT*.',
        },
      ],

      credits: [
        {
          kind: 'list',
          items: [
            { text: 'Travaux menés au sein de l’équipe driverless de TLSe Racing (saison 2025–2026) ; TLSe_Racing_Driverless et PathPlanning hébergent les prototypes de simulation Python/Pygame.' },
            { text: 'Références : poursuite pure (Coulter, 1992), appariement par graphe de Gabriel (Gabriel & Sokal, 1969), RRT* (Karaman & Frazzoli, 2011).' },
          ],
        },
      ],

      links: [
        { label: 'TLSe_Racing_Driverless (simulateur 2D & banc boucle fermée)', href: 'https://github.com/guilhem0908/TLSe_Racing_Driverless' },
        { label: 'PathPlanning (planificateurs, visualiseur & banc 26 pistes)', href: 'https://github.com/guilhem0908/PathPlanning' },
      ],
    },

    // ------------------------------------------------------------- Projet Fil Rouge
    'projet-fil-rouge': {
      metaTitle: 'Projet Fil Rouge — Robot mobile Web Bluetooth | Guilhem Carmouze',
      metaDescription:
        'Robot mobile UPSSITECH (équipe de 6) : IHM monopage Web Bluetooth, intégration flux caméra MJPEG, loi de centrage de balle, cadencement vocal et détecteur de balles couleur en C11 pur.',
      kicker: 'Projet Fil Rouge — UPSSITECH 3A (2024–2025)',
      title: 'Un robot mobile piloté via Web Bluetooth',
      outcome:
        'Réalisation en équipe de six d’un robot mobile autonome (Arduino, Raspberry Pi, cartographie RPLiDAR ICP, commandes vocales, suivi de balle). Développement de l’IHM monopage Web Bluetooth, intégration du flux MJPEG, loi de centrage de balle, cadencement vocal et détecteur de balles couleur en C11 pur.',
      meta: {
        role: 'IHM web, liaison/commande Web Bluetooth, intégration flux caméra MJPEG, loi de centrage de balle, cadencement vocal (Partie 2) ; co-auteur du détecteur C11 sans bibliothèque externe (Partie 1).',
        team: 'Équipe de six (Partie 2 robot physique) / binôme (Partie 1 vision C11).',
        period: 'Janvier 2025 (Partie 1) & Printemps 2025 (Partie 2)',
        organisation: 'UPSSITECH, Université de Toulouse — cursus SRI',
        stack: 'JavaScript, API Web Bluetooth, Bootstrap 5, MJPEG sur HTTP, C11, CMake / GNU Make (plateforme robot : Arduino, Raspberry Pi, RPLiDAR, OpenCV)',
      },
      videoAnchor: 'lead',
      lead: {
        kind: 'media',
        media: 'pfrBall',
        alt: 'Flux caméra du robot montrant des balles bleue et rose entourées avec leurs coordonnées.',
        caption:
          'Flux vidéo du Raspberry Pi affiché dans l’IHM web : les coordonnées détectées alimentent en direct la loi de centrage transmise via Web Bluetooth.',
      },
      summary: {
        problem:
          'Piloter un robot physique depuis un téléphone ou un ordinateur en modes manuel, vocal et suivi de balle sans rompre la connexion Bluetooth à chaque changement de vue.',
        built:
          'Une application monopage Web Bluetooth intégrant le flux MJPEG du Raspberry Pi, une loi de centrage visuel, le cadencement des commandes vocales (2 s/m, 4 s/90°) et un détecteur de balles en C11 pur.',
        result:
          'Démonstration en arène du pilotage manuel, vocal, suivi de balle et cartographie LiDAR ; le détecteur C11 localise 28/28 balles sur les 20 scènes de test en 7 ms par image sur CPU.',
      },

      context: [
        {
          kind: 'text',
          body: [
            'Le Projet Fil Rouge s’étend sur les deux premiers semestres du cycle ingénieur à l’UPSSITECH : la Partie 1 porte sur le développement logiciel bas niveau en C11, tandis que la Partie 2 passe sur un robot mobile réel associant moteurs Arduino, caméra Raspberry Pi, cartographie RPLiDAR ICP, commandes vocales et supervision web.',
          ],
        },
        {
          kind: 'media',
          media: 'pfrRobot',
          wide: true,
          alt: 'Robot mobile à quatre roues dans l’arène de test UPSSITECH à côté du scan RPLiDAR en direct et de la carte SLAM.',
          caption:
            'Le robot mobile de l’équipe dans son arène, accompagné des scans RPLiDAR en direct et de la carte SLAM construite.',
        },
      ],

      built: [
        {
          kind: 'steps',
          items: [
            {
              tag: 'Partie 2 — IHM Web',
              title: 'Interface de commande monopage Web Bluetooth',
              body: 'Conception d’une application monopage Bootstrap 5 basculant sur place entre accueil, pavé manuel et vue vocale afin d’éviter toute coupure du lien Web Bluetooth lors de la navigation, avec indicateur d’état permanent et réglages de vitesse.',
              note: 'Compatible nativement sous Chrome/Edge sur ordinateur (et via Blueify sur iOS).',
              repo: 'PFR2',
              repoNote: 'dépôt d’équipe (Code/IHM)',
            },
            {
              tag: 'Partie 2 — Vision & Commande',
              title: 'Intégration du flux MJPEG & loi de centrage de balle',
              body: 'Intégration du flux vidéo MJPEG servi par le Raspberry Pi en Wi-Fi et écriture de la loi convertissant la position horizontale de la balle en commandes différentielles Arduino (tourner à gauche/droite, avancer, rotation de recherche ou arrêt si perte de flux).',
            },
            {
              tag: 'Partie 2 — Cadencement vocal',
              title: 'Temporisation en boucle ouverte des séquences vocales',
              body: 'Intégration du découpage des consignes vocales françaises (p. ex. avancer de 2 m puis pivoter de 90°) et calibration des délais d’exécution séquentiels (2 s par mètre, 4 s par quart de tour).',
            },
            {
              tag: 'Partie 1 — C11 pur',
              title: 'Détecteur de balles couleur sans dépendance externe',
              body: 'Co-développement d’un programme C11 pur (sans OpenCV) analysant des images RGB 300 × 300 au format texte, segmentant par seuils de couleur, extrayant les composantes 4-connexes et calculant centres et rayons.',
              repo: 'PFR',
              repoNote: 'détecteur C11 + 159 vérifications automatisées',
            },
          ],
        },
        {
          kind: 'pipeline',
          title: 'Boucle de suivi visuel de balle',
          legend: { mine: 'IHM web, flux & loi de centrage', upstream: 'Sous-systèmes embarqués Raspberry Pi & Arduino' },
          loopLabel: 'Flux caméra → coordonnées cible → loi de centrage → écriture Web Bluetooth → moteurs Arduino',
          caption:
            'Architecture double canal reliant la télémétrie vision Wi-Fi du Raspberry Pi à l’actionnement Web Bluetooth Arduino dans une session navigateur unique.',
          nodes: [
            { label: 'Raspberry Pi & Webcam', detail: 'détection couleur OpenCV', mine: false },
            { label: 'Flux MJPEG + (x, y)', detail: 'diffusés sur le Wi-Fi local', mine: false, loop: true },
            { label: 'Vue vidéo dans l’IHM web', detail: 'affichage temps réel', mine: true, loop: true },
            { label: 'Loi de centrage', detail: 'erreur horizontale → rotation / avance / recherche', mine: true, loop: true },
            { label: 'Écriture Web Bluetooth', detail: 'liaison GATT persistante en SPA', mine: true, loop: true },
            { label: 'Pilotage moteurs Arduino', detail: '4 moteurs à courant continu', mine: false, loop: true },
          ],
        },
        {
          kind: 'strip',
          items: [
            { media: 'pfrHmi', alt: 'Téléphone exécutant l’IHM Web Bluetooth pour piloter le robot dans un couloir.', caption: 'IHM mobile pilotant le robot réel en mode manuel.' },
            { media: 'pfrPad', alt: 'Pavé directionnel sur téléphone guidant le robot à travers un hall.', caption: 'Pavé manuel et sélecteurs de vitesse en action.' },
            { media: 'pfrVoice', alt: 'Mode vocal déclenchant le déplacement autonome du robot.', caption: 'Exécution de séquences temporisées par commande vocale.' },
          ],
        },
        {
          kind: 'media',
          media: 'pfrPipeline',
          wide: true,
          alt: 'Chaîne de détection C11 de la Partie 1 : image d’entrée, masques binaires et cercles détectés.',
          caption:
            'Pipeline C11 de la Partie 1 : entrée RGB 300 × 300, masques 4-connexes par couleur et extraction des cercles sans bibliothèque de vision.',
        },
      ],

      results: [
        {
          kind: 'figures',
          items: [
            {
              value: '28 / 28',
              meaning:
                'balles localisées correctement sur les 20 photos d’évaluation de la Partie 1 (0 faux positif sur 3 scènes vides), validées par 159 tests automatisés.',
            },
          ],
        },
        {
          kind: 'table',
          caption: 'Évaluation du détecteur C11 pur sur les 20 scènes de test (RGB 300 × 300, CPU uniquement).',
          head: ['Métrique', 'Valeur', 'Précision'],
          rows: [
            ['Erreur médiane (max) de centre sur 28 balles', '4,1 px (18,0 px)', 'Le pire cas provient de reflets spéculaires rapprochés sur l’orange/jaune.'],
            ['IoU médian (min)', '0,85 (0,59)', 'Les balles bleues sont localisées à quelques pixels près.'],
            ['Temps d’exécution par image 300 × 300', '7 ms (Linux) / 40 ms (Windows)', 'Inclut la lecture complète du fichier texte 1 Mo sur un cœur CPU.'],
            ['Suite de vérifications', '101 + 58 tests', '101 tests unitaires de modules + 58 vérifications de régression sur binaire compilé.'],
          ],
        },
        {
          kind: 'media',
          media: 'pfrContact',
          wide: true,
          alt: 'Planche contact des 20 scènes de test de la Partie 1 montrant les détections et scènes vides.',
          caption:
            'Planche des 20 scènes produite directement par le binaire C11 compilé, incluant les 3 scènes vides.',
        },
      ],

      failed: [
        {
          kind: 'list',
          items: [
            { title: 'Sensibilité à l’éclairage ambiant.', text: 'Les seuils RGB fixes de la Partie 1 chutent sous un assombrissement synthétique à 70 % (0/7 balles jaunes), illustrant l’intérêt d’espaces colorimétriques ou calibrations adaptatives.' },
            { title: 'Cadencement vocal en boucle ouverte.', text: 'En l’absence de codeurs sur les roues du châssis Arduino, la séquence vocale repose sur des durées calibrées (2 s/m, 4 s/90°) plutôt que sur de l’odométrie fermée.' },
            { title: 'Compatibilité navigateur.', text: 'Web Bluetooth requiert un navigateur Chromium sur ordinateur/Android ou un navigateur passerelle dédié sous iOS.' },
          ],
        },
      ],

      credits: [
        {
          kind: 'list',
          items: [
            { text: 'Plateforme robotique de la Partie 2 réalisée collectivement en équipe de six à l’UPSSITECH (PFR2 regroupe code, rapport, présentation et vidéos).' },
            { text: 'Détecteur C11 de la Partie 1 (PFR) co-développé en binôme puis doté d’une suite complète de tests de régression.' },
          ],
        },
      ],

      links: [
        { label: 'PFR2 (dépôt d’équipe du robot : Code/IHM, rapport, démos)', href: 'https://github.com/waliwassim/PFR2' },
        { label: 'PFR (détecteur de balles couleur en C11 & suite de tests)', href: 'https://github.com/guilhem0908/PFR' },
      ],
    },
  },
};

export default frenchTypography(fr);
