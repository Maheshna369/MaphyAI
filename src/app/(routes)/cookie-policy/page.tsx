import { legalDates } from "@/lib/legal";
import React from "react";

const page = () => {
  const cookiePolicyDates = legalDates.cookiePolicy;
  const { effectiveDate, lastUpdated } = cookiePolicyDates;

  const frontendUri = process.env.NEXT_PUBLIC_FRONTEND_URI || "";
  const businessEmail = process.env.NEXT_PUBLIC_BUSINESS_EMAIL || "";
  return (
    <main className="min-h-screen px-4 py-16">
      <article className="mx-auto max-w-3xl">
        {/* Page Header */}
        <header className="mb-10">
          <h1 className="text-4xl font-bold">Cookie Policy</h1>
          <p className="mt-3 text-sm text-gray-500">
            Effective Date: {effectiveDate}
          </p>
          <p className="text-sm text-gray-500">Last Updated: {lastUpdated}</p>
        </header>

        {/* Complete Cookie Policy */}
        <div className="space-y-8 leading-7">
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">1. Introduction</h2>
            <p>Welcome to MaphyAI.</p>
            <p>
              This Cookie Policy explains how MaphyAI uses cookies and similar
              technologies when you visit or interact with our website and
              services.
            </p>
            <p>MaphyAI is operated by Mahesh Kumar Nayak, based in India.</p>
            <p>
              We may use cookies, local storage, session storage and other
              similar technologies to maintain website functionality, support
              authentication, remember user preferences, improve performance and
              understand how visitors interact with our website.
            </p>
            <p>
              This Policy explains the types of technologies we may use, their
              purposes, how third parties may use them and how you can manage
              your preferences.
            </p>
            <p>
              For information about our wider data collection and processing
              practices, please refer to our Privacy Policy.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">2. What Are Cookies?</h2>
            <p>
              Cookies are small text files that websites store in your browser
              or on your device when you visit a website.
            </p>
            <p>
              They allow a website to recognise a browser or device, remember
              certain information and support different website functionalities.
            </p>
            <p>Cookies may be:</p>
            <p>
              <strong>First-party cookies:</strong> Cookies placed directly by
              the website you are visiting. MaphyAI may use these to support its
              own website functionality.
            </p>
            <p>
              <strong>Third-party cookies:</strong> Cookies placed by external
              service providers whose functionality, content or technologies are
              integrated into a website.
            </p>
            <p>Cookies may also be classified according to their duration:</p>
            <p>
              <strong>Session cookies:</strong> Temporary cookies that generally
              expire when you close your browser or when the relevant session
              ends.
            </p>
            <p>
              <strong>Persistent cookies:</strong> Cookies that remain stored on
              your device for a defined period or until you delete them.
            </p>
            <p>
              Not every cookie identifies an individual. However, certain
              cookies and identifiers may be associated with personal
              information depending on how they are used and combined with other
              data.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              3. Similar Technologies We May Use
            </h2>
            <p>
              In addition to cookies, MaphyAI may use other browser-based
              technologies.
            </p>

            <div className="space-y-2">
              <h3 className="text-xl font-medium">3.1 Local Storage</h3>
              <p>
                Local storage allows a website to store information directly in
                your browser.
              </p>
              <p>Depending on the features implemented, it may be used to:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Remember website preferences.</li>
                <li>Store non-sensitive interface settings.</li>
                <li>Maintain certain application states.</li>
                <li>Support website functionality.</li>
              </ul>
              <p>
                Local storage information generally remains available until it
                is removed by the website or cleared by the user.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-medium">3.2 Session Storage</h3>
              <p>
                Session storage allows a website to store information
                temporarily within a particular browser tab.
              </p>
              <p>It may be used to:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Maintain temporary interface states.</li>
                <li>Support certain navigation workflows.</li>
                <li>Store temporary application information.</li>
              </ul>
              <p>
                Session storage is generally cleared when the associated browser
                tab or window is closed.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-medium">
                3.3 Pixels and Similar Tracking Technologies
              </h3>
              <p>
                Where implemented, tracking pixels, tags and similar
                technologies may be used to understand website visits, measure
                interactions, evaluate marketing performance or support
                analytics.
              </p>
              <p>
                Such technologies may transmit information such as page visits,
                browser details, event information and identifiers to the
                relevant service provider.
              </p>
              <p>
                We will disclose applicable tracking activities and obtain any
                required permissions before enabling technologies that require
                consent under applicable law.
              </p>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              4. Types of Cookies and Their Purposes
            </h2>
            <p>
              Depending on the features enabled on MaphyAI, cookies and similar
              technologies may fall into the following categories.
            </p>

            <div className="space-y-2">
              <h3 className="text-xl font-medium">4.1 Essential Cookies</h3>
              <p>
                These technologies are necessary to support the basic operation,
                security and functionality of the website.
              </p>
              <p>They may be used to:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Maintain secure user sessions.</li>
                <li>Support authentication.</li>
                <li>Protect against unauthorised access.</li>
                <li>Maintain website security.</li>
                <li>Support essential application functionality.</li>
                <li>Remember cookie-consent preferences where applicable.</li>
              </ul>
              <p>
                Disabling certain essential technologies may prevent parts of
                MaphyAI from functioning correctly.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-medium">
                4.2 Functional and Preference Cookies
              </h3>
              <p>
                These technologies help remember information and preferences to
                improve your website experience.
              </p>
              <p>Depending on implementation, they may be used to:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Remember interface preferences.</li>
                <li>Retain selected settings.</li>
                <li>Remember certain user preferences.</li>
                <li>Improve consistency across website visits.</li>
              </ul>
              <p>
                These technologies are not essential in every implementation and
                may be subject to user preferences or consent requirements.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-medium">
                4.3 Analytics and Performance Cookies
              </h3>
              <p>
                Where analytics services are enabled, these technologies may
                help us understand how visitors use MaphyAI.
              </p>
              <p>They may collect information such as:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Pages visited.</li>
                <li>Time spent on pages.</li>
                <li>Navigation patterns.</li>
                <li>Browser and device information.</li>
                <li>General website interaction events.</li>
                <li>Error and performance information.</li>
              </ul>
              <p>
                We may use this information to identify performance issues,
                improve website usability and understand general usage patterns.
              </p>
              <p>
                Analytics information may be processed by third-party analytics
                providers according to their applicable terms and privacy
                policies.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-medium">
                4.4 Advertising and Marketing Cookies
              </h3>
              <p>
                If advertising, remarketing or marketing measurement tools are
                implemented, these technologies may be used to:
              </p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Measure advertising effectiveness.</li>
                <li>
                  Understand visitor interactions with marketing campaigns.
                </li>
                <li>Measure conversions.</li>
                <li>Support relevant advertising or remarketing activities.</li>
              </ul>
              <p>
                MaphyAI will only use such technologies where they have actually
                been implemented and subject to applicable legal requirements
                and consent choices.
              </p>
              <p>
                We do not claim to use advertising or remarketing cookies unless
                these tools are enabled on the website.
              </p>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              5. Third-Party Technologies
            </h2>
            <p>
              Certain features of MaphyAI may rely on external service
              providers.
            </p>
            <p>
              Depending on the integrations enabled, third-party technologies
              may be involved in:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Website hosting and infrastructure.</li>
              <li>Authentication.</li>
              <li>Analytics and website performance measurement.</li>
              <li>Embedded third-party content.</li>
              <li>Payment processing.</li>
              <li>Customer support and communication.</li>
            </ul>
            <p>
              Third-party providers may use their own cookies or similar
              technologies when their scripts, widgets or embedded services run
              in your browser.
            </p>
            <p>
              Their use of information is governed by their respective privacy
              policies and applicable contractual arrangements.
            </p>
            <p>
              <strong>Important:</strong> Our server-side integrations with
              services such as MongoDB, HubSpot, n8n, Groq and Google Gemini do
              not automatically mean that these services place cookies in your
              browser. Whether browser-based tracking occurs depends on the
              actual client-side implementation.
            </p>
            <p>
              We encourage you to review the privacy and cookie policies of
              relevant third-party providers when using their integrated
              services.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              6. Cookie Preferences and Consent
            </h2>
            <p>
              Where MaphyAI uses optional cookies or similar technologies that
              require permission under applicable law, we will provide an
              appropriate mechanism for managing your preferences.
            </p>
            <p>
              Depending on the website implementation, this may allow you to:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Accept optional cookies.</li>
              <li>Reject optional cookies.</li>
              <li>Manage preferences by category.</li>
              <li>Change previously selected preferences.</li>
              <li>Withdraw consent where applicable.</li>
            </ul>
            <p>
              Essential technologies required for a feature you have requested
              may continue to operate where legally permitted and necessary for
              that feature.
            </p>
            <p>
              We will not treat simply continuing to browse the website as
              consent where applicable law requires an affirmative consent
              action.
            </p>
            <p>
              Your preferences may be stored through a cookie or another
              browser-storage mechanism so that we can remember your choices.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              7. How to Manage or Delete Cookies
            </h2>
            <p>You can manage cookies through your browser settings.</p>
            <p>Most modern browsers allow you to:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>View cookies stored on your device.</li>
              <li>Delete existing cookies.</li>
              <li>Block certain cookies.</li>
              <li>Block third-party cookies.</li>
              <li>Configure preferences for individual websites.</li>
              <li>Clear browsing data.</li>
            </ul>
            <p>
              You can also clear local storage and session storage through your
              browser's site-data or developer tools settings.
            </p>
            <p>
              Please note that deleting or blocking essential cookies and
              browser storage may:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Sign you out of your account.</li>
              <li>Remove saved preferences.</li>
              <li>Reset certain website settings.</li>
              <li>Affect authentication and session functionality.</li>
              <li>Prevent some features from working correctly.</li>
            </ul>
            <p>
              Browser controls are independent of any preference-management
              features provided by MaphyAI.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">8. Cookie Retention</h2>
            <p>
              Cookies and similar technologies may have different retention
              periods depending on their purpose and provider.
            </p>
            <p>
              Session-based technologies are generally temporary and may expire
              when a browser session ends.
            </p>
            <p>
              Persistent technologies may remain stored for a predetermined
              period or until deleted by the user.
            </p>
            <p>
              Third-party technologies may follow the retention periods
              established by their respective providers.
            </p>
            <p>
              We aim to use storage periods that are appropriate for the purpose
              of the relevant technology and applicable legal requirements.
            </p>
            <p>
              The specific name, provider and expiration period of an individual
              cookie may depend on the current website configuration.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              9. International Visitors
            </h2>
            <p>
              MaphyAI may be accessible to visitors from countries outside
              India.
            </p>
            <p>
              Depending on your location and the applicability of local privacy
              laws, additional requirements concerning cookies, tracking
              technologies, transparency and consent may apply.
            </p>
            <p>
              For example, certain European Union and United Kingdom rules
              require prior consent for non-essential cookies and similar
              technologies, subject to applicable exemptions.
            </p>
            <p>
              Where required, we will use appropriate consent and
              preference-management mechanisms for visitors covered by such
              requirements.
            </p>
            <p>
              Nothing in this Policy is intended to exclude rights granted to
              users under applicable local privacy laws.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              10. Relationship With Our Privacy Policy
            </h2>
            <p>
              This Cookie Policy should be read together with our Privacy
              Policy.
            </p>
            <p>Our Privacy Policy explains:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>What personal information we collect.</li>
              <li>How we use and process personal information.</li>
              <li>How information may be shared with third parties.</li>
              <li>How personal information is stored and retained.</li>
              <li>How you can exercise applicable privacy rights.</li>
            </ul>
            <p>
              Where cookies or similar technologies process information that
              qualifies as personal data, the applicable privacy requirements
              will also apply.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              11. Changes to This Cookie Policy
            </h2>
            <p>We may update this Cookie Policy when:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Website functionality changes.</li>
              <li>New cookies or tracking technologies are introduced.</li>
              <li>Existing integrations are modified or removed.</li>
              <li>Third-party providers change their services.</li>
              <li>Applicable legal or regulatory requirements change.</li>
            </ul>
            <p>
              Any revised version will be published on this page with an updated
              "Last Updated" date.
            </p>
            <p>
              Where required by applicable law, we will provide appropriate
              notice and obtain updated consent before introducing new
              technologies that require permission.
            </p>
            <p>We encourage you to review this page periodically.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">12. Contact Information</h2>
            <p>
              If you have questions about our use of cookies, browser storage or
              tracking technologies, you may contact us.
            </p>
            <div className="space-y-1">
              <p className="font-medium">MaphyAI</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Legal Operator: Mahesh Kumar Nayak</li>
                <li>Website: {frontendUri}</li>
                <li>Support Email: {businessEmail}</li>
                <li>
                  Business Address: CC Colony, North Delhi, Delhi-110007, India
                </li>
                <li>Country: India</li>
              </ul>
            </div>
            <p>
              For broader privacy-related concerns, please refer to our Privacy
              Policy.
            </p>
          </section>

          <footer className="pt-6 border-t text-sm text-gray-500">
            <p>
              {" "}
              &copy;{" "}
              {new Date().getFullYear() === 2026
                ? new Date().getFullYear()
                : `2026-${new Date().getFullYear()}`}{" "}
              MaphyAI. All rights reserved.
            </p>
          </footer>
        </div>
      </article>
    </main>
  );
};

export default page;
