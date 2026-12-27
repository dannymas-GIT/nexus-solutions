import React from 'react';
import { ExternalLink } from 'lucide-react';

const POSTS = [
  {
    href: 'https://www.linkedin.com/posts/aquasafe-powered-by-omnitech-solutions_whats-new-at-aquasafe-this-november-activity-7525956292495196160-WXKy',
    source: 'AquaSafe: Powered by OmniTech Solutions',
    quote:
      'AquaSafe partners with NYSAWWA’s One Water Workforce to support succession planning and workforce development across the water industry.',
  },
  {
    href: 'https://www.linkedin.com/feed/update/urn:li:activity:7533967020166656002',
    source: 'New York Section American Water Works Association',
    quote:
      'Presented by the New York Section American Water Works Association, AquaSafe by OmniTech Solutions, and the Syracuse University Environmental Finance Center.',
  },
] as const;

const CredibilityStrip: React.FC = () => {
  return (
    <section aria-labelledby="credibility-heading" className="w-full">
      <h2 id="credibility-heading" className="text-2xl font-semibold text-white">
        Public notes
      </h2>
      <p className="mt-2 max-w-3xl text-lg leading-relaxed text-blue-100/90">
        Two public posts, quoted and linked as published.
      </p>
      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
        {POSTS.map((post) => (
          <blockquote
            key={post.href}
            className="rounded-2xl border border-white/15 bg-white/5 p-6"
          >
            <p className="text-lg leading-relaxed text-white">“{post.quote}”</p>
            <footer className="mt-4">
              <p className="text-sm text-blue-200/85">{post.source}</p>
              <a
                href={post.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex min-h-[44px] items-center gap-2 text-base font-semibold text-blue-200 hover:text-white"
              >
                Read the public post
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
};

export default CredibilityStrip;
