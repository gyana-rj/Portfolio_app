export type ExperienceBullet = {
  /** Bold-less lead phrase, e.g. "Fixed a silent failure". */
  lead?: string;
  /** Optional pull-request link rendered as "(PR #N)" after the lead. */
  pr?: { label: string; href: string };
  text: string;
};

export type ExperienceEntry = {
  title: string;
  subtitle: string;
  location: string;
  period: string;
  /** Optional link for the entry (e.g. the repository). */
  link?: { label: string; href: string };
  bullets: ExperienceBullet[];
};

export const experience: ExperienceEntry[] = [
  {
    title: 'Open-Source Contributor — yusufaf/quizaroni',
    subtitle: 'Merged pull requests to a React + TypeScript flashcard web app',
    location: 'Remote',
    period: 'Oct 2026',
    link: { label: 'Repo', href: 'https://github.com/yusufaf/quizaroni' },
    bullets: [
      {
        lead: 'Fixed a silent failure',
        pr: { label: 'PR #112', href: 'https://github.com/yusufaf/quizaroni/pull/112' },
        text: 'added a translated react-toastify error toast when deleting categories fails.',
      },
      {
        lead: 'Improved accessibility',
        pr: { label: 'PR #92', href: 'https://github.com/yusufaf/quizaroni/pull/92' },
        text: 'added an aria-label to an icon-only MUI button for screen readers.',
      },
    ],
  },
  {
    title: 'KFintech Internship Program (KFin Technologies Ltd.)',
    subtitle:
      'Applied Fintech Engineering & Mutual Fund Technology — on-campus, with SOA University',
    location: 'Bhubaneswar, India',
    period: 'May 2026 – July 2026',
    bullets: [
      {
        text: 'Completed structured modules in fintech engineering, data systems, and mutual fund technology, covering data management, analytics, cloud & DevOps, transaction systems, and regulatory compliance.',
      },
    ],
  },
];
