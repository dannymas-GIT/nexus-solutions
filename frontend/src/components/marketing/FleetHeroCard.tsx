import React from 'react';
import { ExternalLink } from 'lucide-react';
import type { FleetApp } from '../../data/fleet';

type FleetHeroCardProps = {
  app: FleetApp;
  featured?: boolean;
};

const FleetHeroCard: React.FC<FleetHeroCardProps> = ({ app, featured = false }) => {
  return (
    <article
      className={`overflow-hidden rounded-2xl border border-white/15 bg-white/5 ${
        featured ? 'lg:grid lg:grid-cols-2' : 'flex flex-col'
      }`}
    >
      <div className="relative bg-slate-900 min-h-[12rem]">
        {app.screenshot ? (
          <img
            src={app.screenshot}
            alt={app.screenshotAlt}
            className={`w-full object-cover object-top ${featured ? 'h-64 lg:h-full' : 'h-52'}`}
          />
        ) : (
          <div
            className={`flex h-52 items-center justify-center px-6 text-center ${
              featured ? 'lg:h-full min-h-[16rem]' : ''
            }`}
            role="img"
            aria-label={app.screenshotAlt}
          >
            <div>
              <p className="text-lg font-semibold text-white">Screenshot not available</p>
              <p className="mt-2 text-base text-blue-100/85">
                {app.screenshotGap || 'A public screenshot for this application is not in the repo.'}
              </p>
            </div>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm font-medium uppercase tracking-wide text-blue-200/90">{app.kicker}</p>
        <h3 className="mt-2 text-2xl font-semibold text-white">{app.name}</h3>
        <p className="mt-3 text-lg leading-relaxed text-blue-100/90">{app.summary}</p>
        {app.href ? (
          <a
            href={app.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-[44px] items-center gap-2 text-base font-semibold text-blue-200 hover:text-white"
          >
            Visit live site
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        ) : (
          <p className="mt-5 text-base text-blue-200/80">Public live URL is not listed for this app.</p>
        )}
      </div>
    </article>
  );
};

export default FleetHeroCard;
