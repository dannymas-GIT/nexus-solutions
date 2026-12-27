import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import MarketingPage from '../components/marketing/MarketingPage';
import FleetHeroCard from '../components/marketing/FleetHeroCard';
import CredibilityStrip from '../components/marketing/CredibilityStrip';
import { FLEET_APPS, METHOD_STEPS } from '../data/fleet';

const FEATURED_IDS = ['aquasafe', 'author2publish', 'ghostwriter', '1000doors'];

const SplashPage: React.FC = () => {
  const featured = FLEET_APPS.filter((app) => FEATURED_IDS.includes(app.id));

  return (
    <MarketingPage title="Nexus Solutions — Idea to Production">
      <section className="text-center">
        <p className="text-sm font-medium uppercase tracking-wide text-blue-200/90">
          Partnerships and opportunities
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
          From idea to production
        </h1>
        <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-blue-100/90 md:text-xl">
          Nexus takes a brief and turns it into a live app. A brief is a short note about the idea.
          We research the idea, build the app, and test it. Then the app goes live. You can see the
          work, start a partnership talk, or visit Barnraiser.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/work"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-blue-500 px-7 py-3.5 text-base font-semibold text-white shadow-lg transition-colors hover:bg-blue-400"
          >
            See the work
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
          <Link
            to="/partnerships"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-7 py-3.5 text-base font-medium text-white transition-colors hover:bg-white/20"
          >
            Open partnerships
          </Link>
        </div>
      </section>

      <section aria-labelledby="method-heading" className="mt-16">
        <h2 id="method-heading" className="text-3xl font-semibold text-white">
          The method
        </h2>
        <p className="mt-3 max-w-3xl text-lg leading-relaxed text-blue-100/90">
          Idea Studio already uses this path. We start with a brief. Then we do research and check
          feasibility. Feasibility means asking if the idea can work. Then we build, stage, and go
          live.
        </p>
        <ol className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {METHOD_STEPS.map((item) => (
            <li key={item.step} className="rounded-2xl border border-white/15 bg-white/5 p-6">
              <p className="text-sm font-semibold text-blue-200">{item.step}</p>
              <h3 className="mt-2 text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-lg leading-relaxed text-blue-100/90">{item.detail}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="fleet-heading" className="mt-16">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="fleet-heading" className="text-3xl font-semibold text-white">
              Fleet applications
            </h2>
            <p className="mt-3 max-w-3xl text-lg leading-relaxed text-blue-100/90">
              Here are some of the apps we have built.
            </p>
          </div>
          <Link
            to="/work"
            className="inline-flex min-h-[44px] items-center text-base font-semibold text-blue-200 hover:text-white"
          >
            View all work
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-6">
          {featured.map((app, index) => (
            <FleetHeroCard key={app.id} app={app} featured={index === 0} />
          ))}
        </div>
      </section>

      <div className="mt-16">
        <CredibilityStrip />
      </div>
    </MarketingPage>
  );
};

export default SplashPage;
