// Copy for the parts of the shell that no page owns: structured data and the 404 page.

import { DEFAULT_LANG, type Lang } from './site';
import { frenchTypography } from '../i18n/typography';

export interface ShellCopy {
  /** JSON-LD Person */
  person: { jobTitle: string; school: string; knowsAbout: string[] };
  notFound: {
    title: string;
    description: string;
    kicker: string;
    heading: string;
    text: string;
    requested: string;
    mapAlt: string;
    actions: { home: string; index: string; cv: string };
  };
}

export const shell: Partial<Record<Lang, ShellCopy>> = {
  en: {
    person: {
      jobTitle: 'Final-year robotics engineering student',
      school: 'UPSSITECH, University of Toulouse',
      knowsAbout: [
        '3D Gaussian Splatting',
        '360-degree vision',
        'ROS 2',
        'Robot navigation',
        'Collaborative robotics (Usine 4.0)',
        'Autonomous systems',
      ],
    },
    notFound: {
      title: 'Page not found | Guilhem Carmouze',
      description: 'This page does not exist. Back to the portfolio of Guilhem Carmouze.',
      kicker: 'Error 404',
      heading: 'No path.',
      text: 'The planner searched the occupancy grid and found no route to this address. The link may be mistyped, or the page may have moved.',
      requested: 'Requested',
      mapAlt: 'An occupancy grid with a red planned path that stops in front of a wall',
      actions: { home: 'Back to home', index: 'Project index', cv: 'CV' },
    },
  },
  fr: frenchTypography({
    person: {
      jobTitle: 'Étudiant ingénieur en robotique (5e année)',
      school: 'UPSSITECH, Université de Toulouse',
      knowsAbout: [
        '3D Gaussian Splatting',
        'Vision 360°',
        'ROS 2',
        'Navigation autonome',
        'Robotique collaborative (Usine 4.0)',
        'Systèmes autonomes',
      ],
    },
    notFound: {
      title: 'Page introuvable | Guilhem Carmouze',
      description: 'Cette page n’existe pas. Retour au portfolio de Guilhem Carmouze.',
      kicker: 'Erreur 404',
      heading: 'Aucun chemin.',
      text: 'Le planificateur a parcouru toute la grille et n’a trouvé aucun itinéraire vers cette adresse. Le lien est peut-être mal saisi, ou la page a été déplacée.',
      requested: 'Adresse demandée',
      mapAlt: 'Une grille d’occupation avec un chemin rouge planifié qui s’arrête devant un mur',
      actions: { home: 'Retour à l’accueil', index: 'Index des projets', cv: 'CV' },
    },
  }),
};

/** Shell copy for a language; falls back to English. */
export function getShell(lang: Lang): ShellCopy {
  return shell[lang] ?? shell[DEFAULT_LANG]!;
}
