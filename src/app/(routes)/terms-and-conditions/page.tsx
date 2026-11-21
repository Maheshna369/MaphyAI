import { legalDates } from "@/lib/legal";
import React from "react";

const page = () => {
  const termsAndConditionsDates = legalDates.termsAndConditions;
  const { effectiveDate, lastUpdated } = termsAndConditionsDates;

  const frontendUri = process.env.NEXT_PUBLIC_FRONTEND_URI || "";
  const businessEmail = process.env.NEXT_PUBLIC_BUSINESS_EMAIL || "";
  return (
    <main className="min-h-screen px-4 py-16">
      <article className="mx-auto max-w-3xl">
        <header className="mb-10">
          <h1 className="text-4xl font-bold">Terms & Conditions</h1>
          <p className="mt-3 text-sm text-gray-500">
            Effective Date: {effectiveDate}
          </p>
          <p className="text-sm text-gray-500">Last Updated: {lastUpdated}</p>
        </header>

        <div className="space-y-8 leading-7">
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">1. Introduction</h2>
            <p>Welcome to MaphyAI.</p>
            <p>
              These Terms & Conditions ("Terms") govern your access to and use
              of the MaphyAI website, platform, AI-powered features and
              services.
            </p>
            <p>
              MaphyAI is operated by Mahesh Kumar Nayak, based in India ("we",
              "our", "us", or "MaphyAI").
            </p>
            <p>
              By accessing or using our website, creating an account,
              interacting with our AI features, submitting a service enquiry or
              engaging our development services, you agree to comply with these
              Terms and any additional agreements applicable to the services you
              purchase.
            </p>
            <p>
              Please read these Terms carefully before using MaphyAI. If you do
              not agree with these Terms, you should discontinue use of the
              relevant services.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">2. Definitions</h2>
            <p>For the purposes of these Terms:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>"Website"</strong> refers to the MaphyAI website and
                associated online platform.
              </li>
              <li>
                <strong>"User", "you" or "your"</strong> refers to any
                individual or organisation accessing or using MaphyAI.
              </li>
              <li>
                <strong>"Services"</strong> refers to website development,
                application development, software solutions, AI integrations,
                consulting and other services offered through MaphyAI.
              </li>
              <li>
                <strong>"AI Features"</strong> refers to artificial
                intelligence-powered tools, chatbots and related functionality
                available on the platform.
              </li>
              <li>
                <strong>"User Content"</strong> refers to messages, prompts,
                files, documents, information or other materials submitted by
                users.
              </li>
              <li>
                <strong>"Project Agreement"</strong> refers to an individually
                agreed proposal, Statement of Work (SOW), service agreement or
                other written arrangement governing a specific client project.
              </li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">3. Eligibility</h2>
            <p>By using MaphyAI, you confirm that:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>You are at least 18 years old.</li>
              <li>You have the legal capacity to agree to these Terms.</li>
              <li>
                The information you provide is accurate to the best of your
                knowledge.
              </li>
              <li>
                You will use the website and services in accordance with
                applicable laws.
              </li>
            </ul>
            <p>
              If you access MaphyAI on behalf of a company or organisation, you
              confirm that you have the authority to act on its behalf.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">4. Website and Services</h2>
            <p>
              MaphyAI provides information about our development services and
              allows prospective clients to explore available solutions,
              interact with AI-powered features and submit project enquiries.
            </p>
            <p>Our services may include:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Website and web application development.</li>
              <li>E-commerce development.</li>
              <li>Custom software and SaaS development.</li>
              <li>AI-powered application development and integrations.</li>
              <li>API and third-party service integrations.</li>
              <li>Technical consulting and related development services.</li>
            </ul>
            <p>
              We reserve the right to modify, introduce, suspend or discontinue
              website features and service offerings, subject to applicable
              contractual and legal obligations.
            </p>
            <p>
              Descriptions, demonstrations, portfolio examples and service
              listings on our website are provided for informational purposes.
              They do not guarantee specific results, performance levels or
              project outcomes.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              5. Project Enquiries and Service Engagements
            </h2>
            <p>
              Submitting an enquiry, contact form or service request through
              MaphyAI does not automatically create a binding development
              contract or guarantee that we will accept the project.
            </p>
            <p>
              After reviewing your requirements, we may communicate with you
              regarding:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Project feasibility.</li>
              <li>Scope and technical requirements.</li>
              <li>Estimated timelines.</li>
              <li>Pricing and payment arrangements.</li>
              <li>Deliverables and project milestones.</li>
            </ul>
            <p>
              A development engagement will be governed by the specific terms
              mutually agreed upon between you and MaphyAI through an approved
              proposal, Project Agreement or other written confirmation.
            </p>
            <p>
              The applicable project documentation should clearly establish the
              scope, deliverables, fees, payment schedule, deadlines, revision
              limits, intellectual property arrangements and post-delivery
              support.
            </p>
            <p>
              Where applicable, electronic communications and acceptance may
              form part of a legally binding agreement.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              6. User Accounts and Security
            </h2>
            <p>
              Certain MaphyAI features may require you to create an account.
            </p>
            <p>When creating or maintaining an account, you agree to:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Provide accurate registration information.</li>
              <li>Keep your login credentials confidential.</li>
              <li>Avoid sharing your account with unauthorised individuals.</li>
              <li>Notify us promptly if you suspect unauthorised access.</li>
              <li>
                Take reasonable steps to protect your account and associated
                devices.
              </li>
            </ul>
            <p>
              You are responsible for activities carried out through your
              account to the extent permitted by applicable law.
            </p>
            <p>
              We may restrict, suspend or terminate accounts where there is
              reasonable evidence of fraudulent activity, unauthorised access,
              security threats or violations of these Terms.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">7. Acceptable Use</h2>
            <p>You agree not to use MaphyAI to:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Violate any applicable law or regulation.</li>
              <li>Commit fraud, impersonation or other unlawful activities.</li>
              <li>
                Upload or distribute malicious software, viruses or harmful
                code.
              </li>
              <li>
                Attempt unauthorised access to our systems, servers, databases
                or accounts.
              </li>
              <li>Interfere with website functionality or security.</li>
              <li>
                Conduct unauthorised scraping, automated extraction or abusive
                requests.
              </li>
              <li>
                Reverse engineer or exploit website functionality except where
                applicable law permits.
              </li>
              <li>Harass, threaten or abuse other individuals.</li>
              <li>
                Upload content that infringes another person's intellectual
                property or privacy rights.
              </li>
              <li>
                Use AI features to generate or distribute unlawful, deceptive or
                harmful material.
              </li>
            </ul>
            <p>
              We reserve the right to investigate suspected violations and take
              appropriate action, including restricting access or reporting
              unlawful conduct to relevant authorities where legally required.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              8. User Content and Submitted Information
            </h2>
            <p>
              You retain ownership of the content and materials you submit to
              MaphyAI, subject to any rights belonging to third parties.
            </p>
            <p>By submitting content, you confirm that:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                You have the necessary rights or permissions to provide it.
              </li>
              <li>Your content does not knowingly violate applicable laws.</li>
              <li>
                Your content does not infringe another person's intellectual
                property or other legal rights.
              </li>
              <li>
                You are authorised to share any information or documents you
                submit.
              </li>
            </ul>
            <p>
              You grant MaphyAI a limited, non-exclusive licence to host, store,
              process, transmit and use your submitted content only to the
              extent reasonably necessary to provide the requested features,
              respond to enquiries, deliver services, maintain security and
              fulfil applicable legal obligations.
            </p>
            <p>
              This permission does not transfer ownership of your content to
              MaphyAI.
            </p>
            <p>
              We do not claim an unrestricted right to use your private
              submissions, client documents or AI conversations for unrelated
              commercial purposes.
            </p>
            <p>
              The handling of personal information is further explained in our
              Privacy Policy.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              9. AI-Powered Features and Disclaimer
            </h2>
            <p>
              MaphyAI may provide AI-powered tools and conversational features
              using external AI service providers, including Groq, Google Gemini
              or other providers, depending on availability and implementation.
            </p>
            <p>By using these features, you acknowledge that:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                AI-generated responses may contain inaccuracies, omissions or
                outdated information.
              </li>
              <li>
                AI outputs are generated automatically and may not always
                reflect verified facts.
              </li>
              <li>
                AI responses should be independently reviewed before being used
                for important decisions.
              </li>
              <li>
                AI-generated information does not constitute legal, medical,
                financial or other professional advice.
              </li>
              <li>
                Your prompts and relevant conversation context may be
                transmitted to external AI providers for response generation.
              </li>
              <li>
                AI functionality may be unavailable, interrupted or modified due
                to technical issues or third-party service changes.
              </li>
            </ul>
            <p>
              You are responsible for evaluating the suitability of AI-generated
              information before relying on it.
            </p>
            <p>
              We do not guarantee that AI-generated outputs will be accurate,
              unique, suitable for a particular purpose or free from third-party
              intellectual property concerns.
            </p>
            <p>
              For more information, please refer to our AI Usage Disclaimer.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              10. Development Services and Client Responsibilities
            </h2>
            <p>
              When engaging MaphyAI for a development project, you agree to:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                Provide accurate project requirements and relevant information.
              </li>
              <li>
                Supply necessary content, design references, credentials and
                access permissions.
              </li>
              <li>
                Ensure that materials supplied by you can legally be used for
                the project.
              </li>
              <li>
                Respond to requests for feedback, clarification and approvals
                within reasonable timeframes.
              </li>
              <li>
                Review deliverables and communicate any issues within the agreed
                review period.
              </li>
              <li>Make payments according to the agreed project schedule.</li>
            </ul>
            <p>
              Delays in receiving required information, approvals, feedback or
              access from the client may affect project timelines.
            </p>
            <p>
              Unless otherwise agreed in writing, changes to the original
              project scope may result in additional charges, revised deadlines
              or a separate project agreement.
            </p>
            <p>
              We are not responsible for delays directly caused by your failure
              to provide required materials, approvals or information, subject
              to the applicable Project Agreement.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">11. Fees and Payment</h2>
            <p>
              Fees for development services will be communicated through an
              individual quotation, approved proposal, invoice or Project
              Agreement.
            </p>
            <p>Unless otherwise agreed:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Payments must follow the agreed payment schedule.</li>
              <li>
                Advance payments, milestones and outstanding balances will be
                specified in the relevant project documentation.
              </li>
              <li>
                Applicable taxes, transaction fees and third-party expenses will
                be communicated where relevant.
              </li>
              <li>
                Additional features, revisions outside the agreed scope and new
                requirements may involve additional charges.
              </li>
              <li>
                Payment obligations will be governed by the applicable invoice
                and Project Agreement.
              </li>
            </ul>
            <p>
              Where online payment functionality is made available, payments
              will be processed through the designated payment service provider
              and subject to its applicable terms and conditions.
            </p>
            <p>
              MaphyAI does not request or require users to share full payment
              card numbers, CVV codes, banking passwords or other sensitive
              financial credentials through ordinary contact forms or AI
              conversations.
            </p>
            <p>
              For cancellations and refunds, please refer to our Refund &
              Cancellation Policy.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              12. Project Changes, Revisions and Delivery
            </h2>
            <p>
              Project deliverables, milestones, revision limits, acceptance
              criteria and delivery timelines will be established in the
              relevant Project Agreement.
            </p>
            <p>
              Requests that materially change the agreed requirements may be
              treated as additional work.
            </p>
            <p>
              Any change affecting the project price, scope or delivery schedule
              should be mutually confirmed in writing before the additional work
              begins.
            </p>
            <p>
              We will make reasonable efforts to meet agreed delivery schedules.
              However, timelines may be affected by client delays, third-party
              dependencies, unexpected technical limitations or events beyond
              our reasonable control.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              13. Intellectual Property Rights
            </h2>

            <div className="space-y-2">
              <h3 className="text-xl font-medium">
                13.1 MaphyAI Website and Branding
              </h3>
              <p>
                Unless otherwise stated, the website design, branding, logos,
                visual elements, original content, source code, platform
                functionality and other materials developed for and owned by
                MaphyAI are protected by applicable intellectual property laws.
              </p>
              <p>
                You may not reproduce, redistribute, commercially exploit or
                create unauthorised derivative works from these materials
                without appropriate permission.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-medium">13.2 Client Materials</h3>
              <p>
                Content, trademarks, logos, documents and other materials
                supplied by clients remain the property of their respective
                owners.
              </p>
              <p>
                Clients grant us the limited permissions necessary to use those
                materials for the agreed project.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-medium">
                13.3 Custom Development Deliverables
              </h3>
              <p>
                Ownership and licensing of custom development deliverables,
                including source code, designs, documentation and related
                intellectual property, will be governed by the applicable
                written Project Agreement.
              </p>
              <p>
                Any assignment or transfer of copyright must be documented in
                the manner required by applicable law.
              </p>
              <p>
                Unless otherwise agreed in writing, using MaphyAI or receiving a
                project quotation does not automatically transfer ownership of
                pre-existing MaphyAI materials, reusable components, development
                tools or third-party materials.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-medium">
                13.4 Third-Party and Open-Source Materials
              </h3>
              <p>
                Projects may include third-party software, libraries,
                open-source components, APIs, fonts, templates or other licensed
                materials.
              </p>
              <p>
                Such materials remain subject to their respective licences and
                terms.
              </p>
              <p>
                We cannot transfer ownership of third-party intellectual
                property that we do not own.
              </p>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              14. Third-Party Services and Integrations
            </h2>
            <p>
              MaphyAI may integrate with or rely upon external platforms and
              services, including:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>AI service providers.</li>
              <li>Cloud hosting providers.</li>
              <li>Database and storage providers.</li>
              <li>Authentication platforms.</li>
              <li>Payment gateways.</li>
              <li>CRM and workflow automation services.</li>
              <li>External APIs and software libraries.</li>
            </ul>
            <p>
              These services may be subject to separate terms, fees, privacy
              policies and operational limitations.
            </p>
            <p>
              We do not control the independent operations, availability,
              policies or security practices of third-party providers.
            </p>
            <p>
              Where a development project depends on a third-party service, we
              are not responsible for interruptions, price changes, discontinued
              features, API modifications or failures caused by that provider,
              except to the extent responsibility cannot legally be excluded or
              is expressly accepted under a Project Agreement.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              15. Website Availability and Maintenance
            </h2>
            <p>We aim to keep MaphyAI accessible and functional.</p>
            <p>However, uninterrupted availability is not guaranteed.</p>
            <p>The website may occasionally become unavailable because of:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Scheduled maintenance.</li>
              <li>Software updates.</li>
              <li>Hosting or infrastructure issues.</li>
              <li>Third-party service outages.</li>
              <li>Security incidents.</li>
              <li>Network or internet disruptions.</li>
              <li>Events beyond our reasonable control.</li>
            </ul>
            <p>
              We may modify, update or temporarily suspend website functionality
              for maintenance, security or operational purposes.
            </p>
            <p>
              Nothing in this section overrides any specific uptime or
              maintenance commitments agreed upon in a separate Project
              Agreement.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              16. Disclaimer of Warranties
            </h2>
            <p>
              To the maximum extent permitted by applicable law, MaphyAI is
              provided on an "as available" basis.
            </p>
            <p>We do not guarantee that:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                The website will always be available without interruption.
              </li>
              <li>Every feature will operate without errors.</li>
              <li>
                Website information will always be complete or up to date.
              </li>
              <li>
                AI-generated responses will be accurate or suitable for every
                purpose.
              </li>
              <li>Third-party services will remain continuously available.</li>
              <li>
                Website use will always be compatible with every device, browser
                or configuration.
              </li>
            </ul>
            <p>
              No provision in these Terms excludes any warranty, protection or
              consumer right that cannot legally be excluded under applicable
              law.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              17. Limitation of Liability
            </h2>
            <p>
              To the maximum extent permitted by applicable law, MaphyAI shall
              not be liable for indirect, incidental, special or consequential
              losses arising from the use of the website or its features,
              including loss of profits, business opportunities, data or
              anticipated savings.
            </p>
            <p>We shall not be responsible for losses arising directly from:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Misuse of the website or AI-generated information.</li>
              <li>
                Unauthorised access caused by your failure to protect your
                account credentials.
              </li>
              <li>Third-party service interruptions.</li>
              <li>
                Client-provided content, instructions or materials that infringe
                third-party rights.
              </li>
              <li>Events beyond our reasonable control.</li>
            </ul>
            <p>
              Nothing in these Terms excludes or limits liability for matters
              that cannot legally be excluded or limited, including applicable
              statutory consumer rights and remedies.
            </p>
            <p>
              Any project-specific liability limitations must be expressly
              agreed upon in the relevant Project Agreement and remain subject
              to applicable law.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              18. Suspension and Termination
            </h2>
            <p>
              We may restrict, suspend or terminate access to certain website
              features or user accounts where reasonably necessary due to:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>A material violation of these Terms.</li>
              <li>Fraudulent, abusive or unlawful activity.</li>
              <li>Security threats or attempted unauthorised access.</li>
              <li>A legal or regulatory requirement.</li>
              <li>Technical or operational reasons requiring suspension.</li>
            </ul>
            <p>
              Where reasonably practicable, we will provide appropriate notice
              and an opportunity to address the issue.
            </p>
            <p>
              You may stop using MaphyAI at any time. You may also request
              account closure by contacting us.
            </p>
            <p>
              Termination of a development project, payment obligations,
              outstanding deliverables and refunds will be governed by the
              applicable Project Agreement and our Refund & Cancellation Policy,
              subject to applicable law.
            </p>
            <p>
              Termination does not automatically remove obligations or rights
              that arose before termination.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              19. Privacy and Personal Information
            </h2>
            <p>
              Your use of MaphyAI is also subject to our Privacy Policy, which
              explains how personal information is collected, processed, stored
              and shared.
            </p>
            <p>
              Our use of cookies and similar technologies is described in our
              Cookie Policy.
            </p>
            <p>
              By using the relevant features, you acknowledge that personal
              information may be processed as described in those policies and
              subject to applicable legal requirements.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">20. Third-Party Links</h2>
            <p>
              Our website may contain links to external websites, products or
              services.
            </p>
            <p>
              These links are provided for convenience or informational
              purposes.
            </p>
            <p>
              We do not own or control those external websites and are not
              responsible for their content, availability, security or privacy
              practices.
            </p>
            <p>
              Your access to third-party websites is subject to their own terms
              and policies.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">21. Force Majeure</h2>
            <p>
              We will not be responsible for delays or failures in performing
              obligations to the extent directly caused by events beyond our
              reasonable control.
            </p>
            <p>
              Such events may include natural disasters, war, civil
              disturbances, government restrictions, widespread network
              failures, major infrastructure outages and other events that could
              not reasonably have been prevented.
            </p>
            <p>
              We will make reasonable efforts to resume affected services or
              obligations when the circumstances permit.
            </p>
            <p>
              This section does not remove payment or other obligations that
              have already accrued, except where applicable law provides
              otherwise.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              22. Governing Law and Jurisdiction
            </h2>
            <p>
              These Terms shall be governed by and interpreted in accordance
              with the laws of India.
            </p>
            <p>
              Subject to mandatory legal provisions, disputes arising from these
              Terms shall be referred to the competent courts having
              jurisdiction under applicable Indian law at New Delhi, Delhi.
            </p>
            <p>
              Nothing in this section limits your right to pursue remedies
              before an appropriate consumer commission or other competent
              authority where applicable.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              23. Changes to These Terms
            </h2>
            <p>
              We may revise these Terms periodically to reflect changes in our
              website, services, business practices or applicable legal
              requirements.
            </p>
            <p>
              Updated Terms will be published on this page with a revised "Last
              Updated" date.
            </p>
            <p>
              Where changes materially affect your rights or obligations, we
              will provide reasonable notice through appropriate channels where
              required by law.
            </p>
            <p>
              Your continued use of MaphyAI after revised Terms become effective
              will be subject to applicable notice and acceptance requirements.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              24. Severability and Entire Agreement
            </h2>
            <p>
              If any provision of these Terms is found invalid, unlawful or
              unenforceable, the remaining provisions shall continue to apply to
              the extent permitted by law.
            </p>
            <p>
              These Terms, together with the applicable Privacy Policy, Cookie
              Policy, Refund & Cancellation Policy and any relevant Project
              Agreement, constitute the applicable contractual framework for
              your use of MaphyAI.
            </p>
            <p>
              Where a separate Project Agreement expressly conflicts with these
              Terms regarding a specific development project, the Project
              Agreement will prevail for that project to the extent of the
              conflict.
            </p>
            <p>
              A failure to enforce any provision does not constitute a waiver of
              that provision or any other right.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">25. Contact Information</h2>
            <p>
              If you have questions regarding these Terms, our website or our
              services, please contact us.
            </p>
            <div className="space-y-1">
              <p className="font-medium">MaphyAI</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Legal Operator: Mahesh Kumar Nayak</li>
                <li>Website: {frontendUri}</li>
                <li>Email: {businessEmail}</li>
                <li>
                  Business Address: CC Colony, North Delhi, Delhi-110007, India
                </li>
                <li>Country: India</li>
              </ul>
            </div>
            <p>
              For privacy-related concerns, please refer to the contact details
              in our Privacy Policy.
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
