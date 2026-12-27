import React from 'react';
import MarketingPage from '../components/marketing/MarketingPage';
import FleetHeroCard from '../components/marketing/FleetHeroCard';
import { FLEET_APPS } from '../data/fleet';

const WorkPage: React.FC = () => {
  return (
    <MarketingPage title="Work — Nexus Solutions">
      <h1 className="text-4xl font-bold text-white md:text-5xl">Work</h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-blue-100/90">
        Current fleet applications. Screenshots come from public portfolio assets. If an image is
        missing, the card shows a placeholder instead of a made-up screen.
      </p>
      <div className="mt-10 grid grid-cols-1 gap-6">
        {FLEET_APPS.map((app) => (
          <FleetHeroCard key={app.id} app={app} featured />
        ))}
      </div>
    </MarketingPage>
  );
};

export default WorkPage;
