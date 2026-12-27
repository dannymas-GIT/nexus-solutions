export const PUBLIC_CONTACT_EMAIL = 'dmas@nexus-solutions.us';

export type FleetApp = {
  id: string;
  name: string;
  kicker: string;
  summary: string;
  href?: string;
  screenshot?: string;
  screenshotAlt: string;
};

export const FLEET_APPS: FleetApp[] = [
  {
    id: 'aquasafe',
    name: 'AquaSafe',
    kicker: 'Water compliance',
    summary:
      'AquaSafe watches water quality and plans sampling schedules. It also helps water districts and utilities follow compliance workflows.',
    href: 'https://aquasafe-solutions.us/',
    screenshot: '/images/fleet/aquasafe.png',
    screenshotAlt: 'AquaSafe sample schedules calendar.',
  },
  {
    id: 'nexus',
    name: 'Nexus Solutions',
    kicker: 'Idea to production',
    summary:
      'Nexus Solutions takes a brief through research, build, staging, and a live production app.',
    href: 'https://nexus-solutions.us',
    screenshot: '/images/fleet/nexus.png',
    screenshotAlt: 'Nexus Solutions public landing page.',
  },
  {
    id: 'author2publish',
    name: 'Author2Publish',
    kicker: 'A2P · publishing',
    summary:
      'Author2Publish helps people write and publish together. Work starts from a seed brief. Editorial agents help with editing. Editorial agents are software helpers. The result is a finished package.',
    href: 'https://author2publish.com',
    screenshot: '/images/fleet/author2publish.png',
    screenshotAlt: 'Author2Publish public landing page.',
  },
  {
    id: 'ghostwriter',
    name: 'Ghostwriter',
    kicker: 'Founder voice',
    summary:
      'Ghostwriter rewrites LinkedIn posts and founder content in the founder’s voice. A human editor polishes the work. The client approves it.',
    href: 'https://ghost-writer.us',
    screenshot: '/images/fleet/ghostwriter.png',
    screenshotAlt: 'Ghostwriter public landing page.',
  },
  {
    id: '1000doors',
    name: '1000Doors',
    kicker: 'Property scout',
    summary:
      '1000Doors Property Scout is for real estate investors. Find, analyze, contact, and track deals in one pipeline. A pipeline is one list of deals.',
    href: 'https://1000doors.us',
    screenshot: '/images/fleet/1000doors.png',
    screenshotAlt: '1000Doors public landing page.',
  },
  {
    id: 'ww360',
    name: 'Water Workforce 360',
    kicker: 'Utility workforce',
    summary:
      'Water Workforce 360 helps water utilities plan their workforce. It tracks staffing, vacancies, retirements, and training needs.',
    href: 'https://ww360.aquasafe-solutions.us/',
    screenshot: '/images/fleet/ww360.png',
    screenshotAlt: 'Water Workforce 360 public landing page.',
  },
  {
    id: 'agent-ify',
    name: 'Agent-ify',
    kicker: 'Productized agents',
    summary:
      'Agent-ify offers fixed-scope agent services with human review. Fixed-scope means the work has a set size. Packages run from security snapshots to custom workflows.',
    href: 'https://agent-ify.com',
    screenshot: '/images/fleet/agent-ify.png',
    screenshotAlt: 'Agent-ify packages page.',
  },
  {
    id: 'thehelm',
    name: 'TheHelm',
    kicker: 'Private operations',
    summary:
      'TheHelm runs private agent operations on dedicated hardware. Local memory stays on that hardware. The operator owns access.',
    screenshot: '/images/fleet/thehelm.png',
    screenshotAlt: 'TheHelm dashboard.',
  },
  {
    id: 'campus-comm',
    name: 'Campus-Comm',
    kicker: 'Campus safety',
    summary:
      'Campus-Comm lets people report campus safety concerns. Staff get a triage inbox. Triage means sorting the reports. It is built for independent schools.',
    href: 'https://campus-comm.nexus-solutions.us/',
    screenshot: '/images/fleet/campus-comm.png',
    screenshotAlt: 'Campus-Comm public landing page.',
  },
  {
    id: 'consumer-advocates',
    name: 'Consumer Advocates of Wisconsin',
    kicker: 'Community software',
    summary:
      'Consumer Advocates of Wisconsin teaches the public about consumer law. Wisconsin advocates also get a mailer workspace behind a login.',
    href: 'https://consumeradvocates.barnraise.us/',
    screenshot: '/images/fleet/consumer-advocates.png',
    screenshotAlt: 'Consumer Advocates of Wisconsin public landing page.',
  },
  {
    id: 've-projects',
    name: 'VE Projects',
    kicker: 'Student enterprise',
    summary:
      'VE Projects helps high school Virtual Enterprise teams. It covers CRM, campaign tracking, and project management. CRM means customer records.',
    href: 'https://virtualenterpriseprojects.com',
    screenshotAlt: 'VE Projects picture is not available yet.',
  },
  {
    id: 'barnraiser',
    name: 'Barnraiser',
    kicker: 'Charitable arm',
    summary:
      'Barnraiser is a community software lab. Share an idea, gather a show of hands, and keep a live app standing.',
    href: 'https://barnraise.us',
    screenshot: '/images/fleet/barnraiser.png',
    screenshotAlt: 'Barnraiser public landing page.',
  },
];

export const METHOD_STEPS = [
  {
    step: '01',
    title: 'Brief the idea',
    detail:
      'Write down the problem, who it helps, and what better looks like. Do this before any build starts.',
  },
  {
    step: '02',
    title: 'Research and feasibility',
    detail:
      'Check demand and limits. See whether the idea can ship as a real product. Feasibility means asking if it can work.',
  },
  {
    step: '03',
    title: 'Build in sprints',
    detail:
      'Turn the approved brief into working software. Sprints are short build steps. Review the work along the way.',
  },
  {
    step: '04',
    title: 'Stage, then go live',
    detail:
      'Preview the app on a staging host. A staging host is a test site. Then put the app into production and keep improving it.',
  },
] as const;
