export const projects = [
  {
    title: 'App Forge — AI Mobile App Builder',
    stack: 'Next.js, React Native, TypeScript, Prisma, AWS, Docker',
    bullets: [
      'Built an AI app builder (Gemini) that turns prompts into React Native apps with a live WebContainer preview.',
      'Architected a Bun + Turborepo monorepo of four services, including an AWS Auto Scaling worker orchestrator.',
      'Containerized all services with Docker, automated image builds with GitHub Actions, and added an Expo tunnel.',
    ],
    tags: ['Next.js', 'React Native', 'TypeScript', 'Prisma', 'AWS', 'Docker', 'Gemini', 'WebContainer', 'Bun', 'Turborepo', 'GitHub Actions', 'Expo'],
    github: 'https://github.com/gyana-rj/bolt-mobile-app',
    live: 'https://bolt-mobile-app-frontend.vercel.app',
  },
  {
    title: 'Sonexa — Social Music Streaming Platform',
    stack: 'Next.js, TypeScript, Prisma, PostgreSQL, Docker',
    bullets: [
      'Built listening rooms with synchronized playback, presence tracking, queue upvoting, and a creator dashboard.',
      'Played tracks via the YouTube IFrame API, matching pasted Spotify links to YouTube via oEmbed metadata.',
      'Structured a pnpm + Turborepo monorepo with a shared Prisma package and GitHub Actions Docker CI.',
    ],
    tags: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'Docker', 'pnpm', 'Turborepo', 'GitHub Actions', 'YouTube IFrame API'],
    github: 'https://github.com/gyana-rj/Sonexa',
    live: 'https://sonexa-web.onrender.com/',
  },
  {
    title: 'CNVS — Collaborative Real-Time Whiteboard',
    stack: 'Next.js, TypeScript, WebSockets, Prisma, Docker',
    bullets: [
      'Built a touch-responsive HTML5 Canvas whiteboard (pencil, eraser, shapes, arrows, text) with live multi-user rooms.',
      'Built an Express REST API with JWT auth and a separate WebSocket server that saves shapes to PostgreSQL.',
    ],
    tags: ['Next.js', 'TypeScript', 'WebSockets', 'HTML5 Canvas', 'Express.js', 'JWT', 'PostgreSQL', 'Prisma', 'Docker'],
    github: 'https://github.com/gyana-rj/collaborative-whiteboard',
    live: 'https://www.collaborativewhiteboard.tech/',
  },
  {
    title: 'Freshly — Cross-Platform Grocery & Meal Planner',
    stack: 'React Native, Expo, TypeScript, PostgreSQL',
    bullets: [
      'Built an iOS/Android/Web app with Expo Router typed API routes, Clerk auth, and secure token storage.',
      'Designed a PostgreSQL schema (Drizzle ORM, Neon) with REST endpoints for item CRUD and an insights screen.',
      'Managed state with Zustand; set up EAS builds/OTA updates, lint/typecheck CI, and Sentry error tracking.',
    ],
    tags: ['React Native', 'Expo Router', 'TypeScript', 'PostgreSQL', 'Drizzle ORM', 'Clerk', 'Zustand', 'EAS', 'Sentry'],
    github: 'https://github.com/gyana-rj/freshly-expo',
    live: 'https://devgyana-freshly.expo.app',
  },
  {
    title: 'Second Brain',
    stack: 'React, Node.js, MongoDB',
    bullets: [
      'A content aggregation platform with efficient MongoDB data models to store, categorize, and query large volumes of user links.',
      'Includes a public sharing system using cryptographically secure URLs and secure auth pipelines.',
    ],
    tags: ['TypeScript', 'React', 'Node.js', 'MongoDB', 'Tailwind'],
    github: 'https://github.com/gyana-rj/Projects',
    live: null as string | null,
  },
  {
    title: 'Real-Time Chat Application',
    stack: 'React, Express, WebSockets',
    bullets: [
      'A bidirectional messaging platform using WebSockets for sub-100ms delivery, with concurrent state management across multiple client instances.',
      'Scalable backend that routes high volumes of active connections.',
    ],
    tags: ['React.js', 'TypeScript', 'WebSockets', 'Express.js'],
    github: 'https://github.com/gyana-rj/Projects',
    live: null as string | null,
  },
];
