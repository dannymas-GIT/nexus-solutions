import React from 'react';
import { Link } from 'react-router-dom';
import MarketingPage from '../components/marketing/MarketingPage';
import { PUBLIC_CONTACT_EMAIL } from '../data/fleet';

const OPEN_WORK = [
  {
    name: 'Author2Publish (A2P)',
    detail:
      'Open conversation for companies that publish, edit, or distribute independent work and want to explore a collaboration around Author2Publish.',
    href: 'https://author2publish.com',
  },
  {
    name: 'Ghostwriter',
    detail:
      'Open conversation for teams that help founders keep a public voice, including editorial, approval, or distribution partners around Ghostwriter.',
    href: 'https://ghost-writer.us',
  },
  {
    name: '1000Doors',
    detail:
      'Open conversation for real-estate operators, data providers, or investor tools that want to explore work around 1000Doors Property Scout.',
    href: 'https://1000doors.us',
  },
] as const;

const PartnershipsPage: React.FC = () => {
  const mailto = `mailto:${PUBLIC_CONTACT_EMAIL}?subject=${encodeURIComponent(
    'Nexus partnership inquiry'
  )}`;

  return (
    <MarketingPage title="Partnerships — Nexus Solutions">
      <p className="inline-flex min-h-[44px] items-center rounded-full border border-amber-300/40 bg-amber-400/15 px-4 text-base font-semibold text-amber-100">
        Open — not existing partnerships
      </p>
      <h1 className="mt-5 text-4xl font-bold text-white md:text-5xl">Partnerships</h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-blue-100/90">
        These are potential partnerships for current work. Nothing on this page claims that a
        partnership is already in place.
      </p>

      <div className="mt-10 grid grid-cols-1 gap-5">
        {OPEN_WORK.map((item) => (
          <article key={item.name} className="rounded-2xl border border-white/15 bg-white/5 p-6">
            <p className="text-sm font-semibold uppercase tracking-wide text-amber-100">Open</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">{item.name}</h2>
            <p className="mt-3 text-lg leading-relaxed text-blue-100/90">{item.detail}</p>
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-[44px] items-center text-base font-semibold text-blue-200 hover:text-white"
            >
              View the live product
            </a>
          </article>
        ))}
      </div>

      <section className="mt-12 rounded-2xl border border-white/15 bg-white/5 p-6 md:p-8">
        <h2 className="text-2xl font-semibold text-white">Like-minded companies</h2>
        <p className="mt-3 max-w-3xl text-lg leading-relaxed text-blue-100/90">
          If your company ships production software, agent systems, or operator tools and wants to
          talk about working together, send a short note. This is an inquiry path, not a partner
          directory.
        </p>
        <a
          href={mailto}
          className="mt-6 inline-flex min-h-[48px] items-center rounded-xl bg-blue-500 px-6 py-3 text-base font-semibold text-white hover:bg-blue-400"
        >
          Email {PUBLIC_CONTACT_EMAIL}
        </a>
        <p className="mt-4 text-base text-blue-200/85">
          Workspace operators can still{' '}
          <Link to="/login" className="font-semibold text-blue-200 underline hover:text-white">
            Sign In
          </Link>
          .
        </p>
      </section>
    </MarketingPage>
  );
};

export default PartnershipsPage;
