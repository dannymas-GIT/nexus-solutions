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
          Solutions. CTO means chief technology officer. OmniTech Solutions is the company behind
          AquaSafe.
        </p>
        <p>
          Nexus Solutions takes an idea through research, build, staging, and a live app. Staging
          means a test copy before launch. Then we keep the product running.
        </p>
        <p>
          AquaSafe is the OmniTech Solutions water-quality product. It shows water-quality
          records, sample results, and alerts. It is for districts and utilities. The other
          fleet applications are current work as well.
        </p>
      </div>
      <div className="mt-12">
        <CredibilityStrip />
      </div>
    </MarketingPage>
  );
};

export default AboutPage;
