import React from 'react';
import { Link } from 'react-router-dom';

const MarketingFooter: React.FC = () => {
  return (
    <footer className="border-t border-white/10 bg-slate-950/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between">
        <p className="text-base text-blue-100/85">
          Nexus Solutions presents current work, open partnership conversations, and the Barnraiser
          charitable arm.
        </p>
        <nav aria-label="Footer" className="flex flex-wrap gap-3">
          <Link
            to="/privacy"
            className="inline-flex min-h-[44px] items-center text-base font-medium text-blue-200 hover:text-white"
          >
            Privacy
          </Link>
          <Link
            to="/login"
            className="inline-flex min-h-[44px] items-center text-base font-medium text-blue-200 hover:text-white"
          >
            Sign In
          </Link>
        </nav>
      </div>
    </footer>
  );
};

export default MarketingFooter;
