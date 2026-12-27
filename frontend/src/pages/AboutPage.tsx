import React from 'react';
import MarketingPage from '../components/marketing/MarketingPage';
import CredibilityStrip from '../components/marketing/CredibilityStrip';

const AboutPage: React.FC = () => {
  return (
    <MarketingPage title="About — Nexus Solutions">
      <h1 className="text-4xl font-bold text-white md:text-5xl">About</h1>
      <div className="mt-8 max-w-3xl space-y-5 text-lg leading-relaxed text-blue-100/90">
        <p>
          <strong className="text-white">Danny Mas</strong> is Founder and CTO of OmniTech
          Solutions, the company behind AquaSafe.
        </p>
        <p>
          Nexus Solutions is the presentation house for that production work: take an idea through
          research, build, staging, and a live application, then keep the product running.
        </p>
        <p>
          AquaSafe is OmniTech’s water-compliance product for districts and utilities. Other fleet
          applications sit alongside it as current work, not as a consulting catalog.
        </p>
      </div>
      <div className="mt-12">
        <CredibilityStrip />
      </div>
    </MarketingPage>
  );
};

export default AboutPage;
