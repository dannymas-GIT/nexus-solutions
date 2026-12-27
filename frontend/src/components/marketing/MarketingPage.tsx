import React, { useEffect } from 'react';
import MarketingNavbar from '../navigation/MarketingNavbar';
import MarketingFooter from './MarketingFooter';

type MarketingPageProps = {
  title: string;
  children: React.ReactNode;
};

const MarketingPage: React.FC<MarketingPageProps> = ({ title, children }) => {
  useEffect(() => {
    document.title = title;
    return () => {
      document.title = 'Nexus Solutions — Idea to Production';
    };
  }, [title]);

  return (
    <div className="marketing-surface min-h-screen flex flex-col bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 text-white">
      <MarketingNavbar />
      <main className="relative flex-1">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:16px_24px]" />
        </div>
        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 md:py-16">
          {children}
        </div>
      </main>
      <MarketingFooter />
    </div>
  );
};

export default MarketingPage;
