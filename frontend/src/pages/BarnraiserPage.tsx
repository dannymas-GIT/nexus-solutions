import React, { useMemo, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import MarketingPage from '../components/marketing/MarketingPage';
import { FLEET_APPS, PUBLIC_CONTACT_EMAIL } from '../data/fleet';

const BarnraiserPage: React.FC = () => {
  const [appId, setAppId] = useState(FLEET_APPS[0]?.id || '');
  const [note, setNote] = useState('');

  const selected = useMemo(
    () => FLEET_APPS.find((app) => app.id === appId) || FLEET_APPS[0],
    [appId]
  );

  const mailto = useMemo(() => {
    const subject = `Fleet feedback: ${selected?.name || 'Nexus application'}`;
    const body = [
      `Application: ${selected?.name || ''}`,
      '',
      note.trim() || '(Add your feedback here.)',
    ].join('\n');
    return `mailto:${PUBLIC_CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  }, [note, selected]);

  return (
    <MarketingPage title="Barnraiser — Nexus Solutions">
      <h1 className="text-4xl font-bold text-white md:text-5xl">Barnraiser</h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-blue-100/90">
        Barnraiser is the charitable arm: a community software lab where people share an idea, raise
        a hand to help, and keep a live app standing. Nexus hands that work off to the Barnraiser
        site.
      </p>
      <a
        href="https://barnraise.us"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-blue-500 px-7 py-3.5 text-base font-semibold text-white hover:bg-blue-400"
      >
        Continue to barnraise.us
        <ExternalLink className="h-5 w-5" aria-hidden="true" />
      </a>

      <section className="mt-12 rounded-2xl border border-white/15 bg-white/5 p-6 md:p-8">
        <h2 className="text-2xl font-semibold text-white">Fleet feedback</h2>
        <p className="mt-3 max-w-3xl text-lg leading-relaxed text-blue-100/90">
          There is no feedback backend in this repo. This form stores nothing. It opens your email
          app with a draft to the public Nexus contact already listed on the Privacy page.
        </p>
        <form
          className="mt-6 space-y-5"
          onSubmit={(event) => {
            event.preventDefault();
            window.location.href = mailto;
          }}
        >
          <div>
            <label htmlFor="fleet-app" className="mb-2 block text-base font-medium text-white">
              Application
            </label>
            <select
              id="fleet-app"
              value={appId}
              onChange={(event) => setAppId(event.target.value)}
              className="min-h-[48px] w-full rounded-lg border border-white/20 bg-slate-950 px-3 py-2 text-base text-white"
            >
              {FLEET_APPS.map((app) => (
                <option key={app.id} value={app.id}>
                  {app.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="fleet-note" className="mb-2 block text-base font-medium text-white">
              Feedback
            </label>
            <textarea
              id="fleet-note"
              value={note}
              onChange={(event) => setNote(event.target.value)}
              rows={5}
              className="w-full rounded-lg border border-white/20 bg-slate-950 px-3 py-3 text-base text-white"
              placeholder="What should we know about this application?"
            />
          </div>
          <button
            type="submit"
            className="inline-flex min-h-[48px] items-center rounded-xl bg-white/10 px-6 py-3 text-base font-semibold text-white hover:bg-white/20"
          >
            Open email draft
          </button>
        </form>
      </section>
    </MarketingPage>
  );
};

export default BarnraiserPage;
