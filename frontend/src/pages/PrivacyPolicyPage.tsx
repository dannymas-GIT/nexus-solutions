/**
 * Public Privacy Policy for Nexus Solutions.
 * Shared URL for Meta / social developer apps and site visitors.
 */
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import MarketingNavbar from '../components/navigation/MarketingNavbar';

const LAST_UPDATED = 'December 2, 2026';
const CONTACT_EMAIL = 'dmas@nexus-solutions.us';

const PrivacyPolicyPage: React.FC = () => {
  useEffect(() => {
    document.title = 'Privacy Policy — Nexus Solutions';
    return () => {
      document.title = 'Nexus Solutions — Data Convergence & Executive Intelligence';
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-indigo-950 text-white">
      <MarketingNavbar />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-14 md:py-20">
        <p className="text-sm text-blue-200/80 mb-3">Last updated: {LAST_UPDATED}</p>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Privacy Policy</h1>
        <p className="text-lg text-blue-100/90 leading-relaxed mb-10">
          This page explains how Nexus Solutions (&quot;Nexus,&quot; &quot;we,&quot; &quot;us&quot;) handles information when
          you use nexus-solutions.us, related Nexus-operated products (including social scheduling
          tools we host), and OAuth connections to third-party platforms such as Meta (Facebook /
          Instagram) and, when enabled, X.
        </p>

        <div className="space-y-10 text-base md:text-lg text-blue-50/95 leading-relaxed">
          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">Who we are</h2>
            <p>
              Nexus Solutions operates corporate data-convergence, reporting, and related software
              services at{' '}
              <a
                href="https://nexus-solutions.us"
                className="text-blue-300 hover:text-white underline underline-offset-2"
              >
                https://nexus-solutions.us
              </a>
              . We also operate brand and social tooling under Nexus infrastructure (for example
              Postiz at social.nexus-solutions.us) used by Nexus and by portfolio brands such as
              Barnraiser.
            </p>
            <p className="mt-3">
              Contact for privacy questions:{' '}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-blue-300 hover:text-white underline underline-offset-2"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">Information we collect</h2>
            <ul className="list-disc pl-6 space-y-2 text-blue-100/90">
              <li>
                <span className="text-white font-medium">Account &amp; contact data</span> — name,
                email, company, and related details you provide when requesting an audit, creating
                a workspace account, or contacting us.
              </li>
              <li>
                <span className="text-white font-medium">Workspace &amp; deliverable data</span> —
                documents, KPIs, reports, and client portal materials you upload or generate in
                Nexus products.
              </li>
              <li>
                <span className="text-white font-medium">Social / OAuth integration data</span> —
                when you connect a social channel through Nexus-hosted scheduling tools, we (or our
                processor) receive tokens and profile/page identifiers needed to list pages,
                publish posts, and manage the connection you authorize. For Meta this may include
                Facebook Login for Business / Login for Business flows, Page metadata, posting
                permissions, and related engagement data exposed by the APIs you approve. X
                connections, when enabled, follow the same pattern for the scopes you grant.
              </li>
              <li>
                <span className="text-white font-medium">Usage &amp; technical data</span> — IP
                address, browser type, pages viewed, and similar logs needed to operate and secure
                the service.
              </li>
            </ul>
            <p className="mt-3 text-blue-100/90">
              We do not sell personal information. We do not use Meta platform data to build
              advertising profiles for unrelated third parties.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">How we use information</h2>
            <ul className="list-disc pl-6 space-y-2 text-blue-100/90">
              <li>Provide, secure, and improve Nexus websites and products.</li>
              <li>Respond to audit requests and support inquiries.</li>
              <li>
                Authenticate social accounts you connect and schedule or publish content you choose
                to post.
              </li>
              <li>Meet legal, security, and abuse-prevention obligations.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">Cookies and analytics</h2>
            <p className="text-blue-100/90">
              Public marketing pages may load Google Analytics 4 (GA4) when a measurement ID is
              configured. GA4 may set cookies or use similar identifiers to measure aggregate
              traffic. Authenticated workspace routes and magic-link client portals are not
              included in that public tracking path. You can block analytics cookies via your
              browser settings; essential cookies or local storage needed for sign-in and session
              security may still be required for the product to work.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">Third parties</h2>
            <p className="text-blue-100/90 mb-3">
              We share data only as needed to run the services you use, including:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-blue-100/90">
              <li>
                <span className="text-white font-medium">Meta Platforms</span> — when you connect
                Facebook/Instagram (or related Meta products) via Login for Business or similar
                OAuth. Their processing is governed by Meta&apos;s terms and policies.
              </li>
              <li>
                <span className="text-white font-medium">X (Twitter)</span> — when an X integration
                is enabled and you authorize it.
              </li>
              <li>
                <span className="text-white font-medium">Google Analytics</span> — optional public
                site measurement as described above.
              </li>
              <li>
                <span className="text-white font-medium">Infrastructure providers</span> — hosting,
                email, and similar vendors who process data under our instructions to keep services
                running.
              </li>
            </ul>
            <p className="mt-3 text-blue-100/90">
              Content you publish to a social network becomes subject to that network&apos;s rules
              and audience settings. Disconnecting an integration in our tools (or revoking access
              in the platform&apos;s security settings) stops new API access; it does not delete
              posts already published on the third-party platform.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">Retention</h2>
            <p className="text-blue-100/90">
              We keep account, workspace, and integration data for as long as needed to provide the
              service, resolve disputes, and meet legal or security requirements. OAuth tokens are
              retained while a connection remains active and are removed or invalidated when you
              disconnect or when tokens expire and are not refreshed. Lead and contact form
              submissions are kept long enough to respond and follow up, then archived or deleted
              according to ordinary business practice.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">Your rights and choices</h2>
            <p className="text-blue-100/90">
              Depending on where you live, you may have rights to access, correct, delete, or
              export personal information we hold, or to object to certain processing. To make a
              request, email{' '}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-blue-300 hover:text-white underline underline-offset-2"
              >
                {CONTACT_EMAIL}
              </a>
              . You can also disconnect social integrations in the scheduling product or revoke
              app access from your Meta / X account settings. We may need to verify your identity
              before fulfilling a request.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">Children</h2>
            <p className="text-blue-100/90">
              Our services are directed to businesses and professionals. We do not knowingly
              collect personal information from children under 13 (or the equivalent age in your
              jurisdiction).
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">Changes</h2>
            <p className="text-blue-100/90">
              We may update this policy as products or legal requirements change. The &quot;Last
              updated&quot; date at the top will change when we do. Continued use of the services
              after an update means you accept the revised policy.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">Contact</h2>
            <p className="text-blue-100/90">
              Nexus Solutions
              <br />
              Email:{' '}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-blue-300 hover:text-white underline underline-offset-2"
              >
                {CONTACT_EMAIL}
              </a>
              <br />
              Web:{' '}
              <a
                href="https://nexus-solutions.us"
                className="text-blue-300 hover:text-white underline underline-offset-2"
              >
                https://nexus-solutions.us
              </a>
            </p>
          </section>
        </div>

        <p className="mt-12 text-sm text-blue-200/70 leading-relaxed">
          This page is provided for transparency. It is not legal advice. If you need advice about
          your compliance obligations, consult qualified counsel.
        </p>

        <p className="mt-8">
          <Link
            to="/"
            className="text-blue-300 hover:text-white underline underline-offset-2 text-base"
          >
            ← Back to Nexus home
          </Link>
        </p>
      </main>
    </div>
  );
};

export default PrivacyPolicyPage;
