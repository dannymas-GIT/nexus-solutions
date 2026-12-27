export const PUBLIC_CONTACT_EMAIL = 'dmas@nexus-solutions.us';

export type FleetApp = {
  id: string;
  name: string;
  kicker: string;
  summary: string;
  href?: string;
  screenshot?: string;
  screenshotAlt: string;
  screenshotGap?: string;
};

export const FLEET_APPS: FleetApp[] = [
  {
    id: 'aquasafe',
    name: 'AquaSafe',
    kicker: 'Water compliance',
    summary:
      'Water-quality monitoring, sampling schedules, and compliance workflows for water districts and utilities.',
    href: 'https://aquasafe-solutions.us/',
    screenshot: '/images/fleet/aquasafe.png',
    screenshotAlt: 'AquaSafe sample schedules calendar from the public portfolio screenshot.',
  },
  {
    id: 'nexus',
    name: 'Nexus Solutions',
    kicker: 'Idea to production',
    summary:
      'The house for this fleet: take a brief through research, build, staging, and a live production app.',
    href: 'https://nexus-solutions.us',
    screenshot: '/images/fleet/nexus.png',
    screenshotAlt: 'Nexus Solutions public landing page from the public portfolio screenshot.',
  },
  {
    id: 'author2publish',
    name: 'Author2Publish',
    kicker: 'A2P · publishing',
    summary:
      'Collaborative storytelling and publishing, from a seed brief through editorial agents to a finished package.',
    href: 'https://author2publish.com',
    screenshot: '/images/fleet/author2publish.png',
    screenshotAlt: 'Author2Publish public landing page from the public portfolio screenshot.',
  },
  {
    id: 'ghostwriter',
    name: 'Ghostwriter',
    kicker: 'Founder voice',
    summary:
      'Voice-conditioned LinkedIn rewrites and founder content, with human editor polish and client approval.',
    href: 'https://ghost-writer.us',
    screenshot: '/images/fleet/ghostwriter.png',
    screenshotAlt: 'Ghostwriter public landing page from the public portfolio screenshot.',
  },
  {
    id: '1000doors',
    name: '1000Doors',
    kicker: 'Property scout',
    summary:
      'Property Scout for real estate investors: find, analyze, contact, and track deals in one pipeline.',
    href: 'https://1000doors.us',
    screenshot: '/images/fleet/1000doors.png',
    screenshotAlt: '1000Doors public landing page from the public portfolio screenshot.',
  },
  {
    id: 'ww360',
    name: 'Water Workforce 360',
    kicker: 'Utility workforce',
    summary:
      'Employer-side workforce planning for water utilities: staffing, vacancies, retirements, and training needs.',
    href: 'https://ww360.aquasafe-solutions.us/',
    screenshot: '/images/fleet/ww360.png',
    screenshotAlt: 'Water Workforce 360 public landing page from the public portfolio screenshot.',
  },
  {
    id: 'agent-ify',
    name: 'Agent-ify',
    kicker: 'Productized agents',
    summary:
      'Fixed-scope agent services with human review, from security snapshots to custom workflows.',
    href: 'https://agent-ify.com',
    screenshot: '/images/fleet/agent-ify.png',
    screenshotAlt: 'Agent-ify packages page from the public portfolio screenshot.',
  },
  {
    id: 'thehelm',
    name: 'TheHelm',
    kicker: 'Private operations',
    summary:
      'Private agentic operations on dedicated hardware, with local memory and operator-owned access.',
    screenshot: '/images/fleet/thehelm.png',
    screenshotAlt: 'TheHelm dashboard from the public portfolio screenshot.',
  },
  {
    id: 'campus-comm',
    name: 'Campus-Comm',
    kicker: 'Campus safety',
    summary:
      'Drop-in campus safety reporting plus a staff triage inbox for independent schools.',
    href: 'https://campus-comm.nexus-solutions.us/',
    screenshot: '/images/fleet/campus-comm.png',
    screenshotAlt: 'Campus-Comm public landing page from the public portfolio screenshot.',
  },
  {
    id: 'consumer-advocates',
    name: 'Consumer Advocates of Wisconsin',
    kicker: 'Community software',
    summary:
      'Public consumer-law education paired with a login-gated mailer workspace for Wisconsin advocates.',
    href: 'https://consumeradvocates.barnraise.us/',
    screenshot: '/images/fleet/consumer-advocates.png',
    screenshotAlt:
      'Consumer Advocates of Wisconsin public landing page from the public portfolio screenshot.',
  },
  {
    id: 've-projects',
    name: 'VE Projects',
    kicker: 'Student enterprise',
    summary:
      'CRM, campaign tracking, and project management for high school Virtual Enterprise teams.',
    href: 'https://virtualenterpriseprojects.com',
    screenshotAlt: 'VE Projects screenshot placeholder.',
    screenshotGap:
      'No public VE Projects screenshot is in this repo or on the public portfolio story page.',
  },
  {
    id: 'barnraiser',
    name: 'Barnraiser',
    kicker: 'Charitable arm',
    summary:
      'Community software lab: share an idea, gather a show of hands, and keep a live app standing.',
    href: 'https://barnraise.us',
    screenshot: '/images/fleet/barnraiser.png',
    screenshotAlt: 'Barnraiser public landing page from the public portfolio screenshot.',
  },
];

export const METHOD_STEPS = [
  {
    step: '01',
    title: 'Brief the idea',
    detail: 'Capture the problem, who it helps, and what better looks like before any build starts.',
  },
  {
    step: '02',
    title: 'Research and feasibility',
    detail: 'Check demand, constraints, and whether the idea can ship as a real product.',
  },
  {
    step: '03',
    title: 'Build in sprints',
    detail: 'Turn the approved brief into working software with review gates along the way.',
  },
  {
    step: '04',
    title: 'Stage, then go live',
    detail: 'Preview on a staging host, then put the app into production and keep improving it.',
  },
] as const;
