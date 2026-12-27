import React from 'react';
import { Link } from 'react-router-dom';
import MarketingPage from '../components/marketing/MarketingPage';
import { PUBLIC_CONTACT_EMAIL } from '../data/fleet';

const OPEN_WORK = [
  {
    name: 'Author2Publish (A2P)',
    detail:
      'Do you publish, edit, or share independent work? We would like to talk about Author2Publish.',
    href: 'https://author2publish.com',
  },
  {
    name: 'Ghostwriter',
    detail:
      'Do you help founders keep a public voice? That can mean editing, approval, or sharing. We would like to talk about Ghostwriter.',
    href: 'https://ghost-writer.us',
  },
  {
    name: '1000Doors',
    detail:
      'Do you run real estate work, share property data, or make investor tools? We would like to talk about 1000Doors Property Scout.',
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
        Open talks. No partnership is in place yet.
      </p>
      <h1 className="mt-5 text-4xl font-bold text-white md:text-5xl">Partnerships</h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-blue-100/90">
        We are open to talking with companies about this work.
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
          Does your company ship production software? Production software means apps people use for
          real work. We also want to hear from teams that build agent systems or operator tools.
          Agent systems are software helpers. Operator tools help people run day-to-day work. If you
          want to talk about working together, send a short note.
        </p>
        <a
          href={mailto}
          className="mt-6 inline-flex min-h-[48px] items-center rounded-xl bg-blue-500 px-6 py-3 text-base font-semibold text-white hover:bg-blue-400"
        >
          Email {PUBLIC_CONTACT_EMAIL}
        </a>
        <p className="mt-4 text-base text-blue-200/85">
          If you already use the Nexus workspace, you can{' '}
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
