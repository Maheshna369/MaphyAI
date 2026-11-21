import { legalDates } from "@/lib/legal";
import React from "react";

const page = () => {
  const privacyPolicyDates = legalDates.privacyPolicy;
  const { effectiveDate, lastUpdated } = privacyPolicyDates;

  const frontendUri = process.env.NEXT_PUBLIC_FRONTEND_URI || "";
  const businessEmail = process.env.NEXT_PUBLIC_BUSINESS_EMAIL || "";
  return (
    <main className="min-h-screen px-4 py-16">
      <article className="mx-auto max-w-3xl">
        {/* Page Header */}
        <header className="mb-10">
          <h1 className="text-4xl font-bold">Privacy Policy</h1>
          <p className="mt-3 text-sm text-gray-500">
            Effective Date: {effectiveDate}
          </p>
          <p className="text-sm text-gray-500">Last Updated: {lastUpdated}</p>
        </header>

        {/* Complete Privacy Policy */}
        <div className="space-y-8">
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">1. Introduction</h2>
            <p>Welcome to MaphyAI.</p>
            <p>
              This Privacy Policy explains how MaphyAI ("we", "our", "us", or
              "MaphyAI") collects, uses, stores, processes and protects personal
              information when you access our website, use our services,
              interact with our AI-powered features, submit project enquiries,
              or communicate with us.
            </p>
            <p>MaphyAI is operated by Mahesh Kumar Nayak, based in India.</p>
            <p>
              We respect your privacy and are committed to handling your
              personal information responsibly and in accordance with applicable
              Indian laws and regulations, including the Information Technology
              Act, 2000, the applicable Information Technology Rules, and the
              Digital Personal Data Protection Act, 2023, as and when its
              relevant provisions come into force.
            </p>
            <p>
              By using MaphyAI, you acknowledge that you have had an opportunity
              to read this Privacy Policy.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              2. Information We Collect
            </h2>
            <p>
              Depending on how you interact with MaphyAI, we may collect the
              following categories of information.
            </p>

            <div className="space-y-2">
              <h3 className="text-xl font-medium">
                2.1 Personal and Contact Information
              </h3>
              <p>
                When you contact us, request a service, or submit a project
                enquiry, we may collect:
              </p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Full name.</li>
                <li>Email address.</li>
                <li>Phone number, if provided.</li>
                <li>Company or organisation name.</li>
                <li>Professional information.</li>
                <li>Project requirements and descriptions.</li>
                <li>
                  Preferred services, budget and estimated project timeline.
                </li>
                <li>Any additional information you voluntarily provide.</li>
              </ul>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-medium">
                2.2 Account and Authentication Information
              </h3>
              <p>When you create or access an account, we may process:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Account name and email address.</li>
                <li>User identifiers and authentication information.</li>
                <li>Login sessions and authentication tokens.</li>
                <li>Account preferences and related settings.</li>
              </ul>
              <p>
                Authentication credentials are handled through the
                authentication mechanisms implemented on the platform. You
                should never share your account password with us through
                messages or AI conversations.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-medium">
                2.3 AI Conversations and Submitted Content
              </h3>
              <p>
                When you interact with MaphyAI's AI-powered features, we may
                collect and process:
              </p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Messages and prompts you submit.</li>
                <li>
                  Conversation history, where conversation history is enabled.
                </li>
                <li>Information you voluntarily share during conversations.</li>
                <li>
                  Files, documents or other content you upload, where supported.
                </li>
                <li>
                  AI-generated responses and related conversation metadata.
                </li>
              </ul>
              <p>
                This information may be processed by external AI service
                providers to generate responses.
              </p>
              <p>
                Please avoid submitting passwords, payment card details,
                confidential business information, or sensitive personal
                information through AI conversations unless a particular feature
                explicitly requires it and appropriate safeguards are provided.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-medium">
                2.4 Technical and Usage Information
              </h3>
              <p>
                When you access our website, certain technical information may
                be collected automatically, depending on the technologies
                enabled.
              </p>
              <p>This may include:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>IP address.</li>
                <li>Browser type and version.</li>
                <li>Device type and operating system.</li>
                <li>Website access timestamps.</li>
                <li>Pages visited and general interaction information.</li>
                <li>Session identifiers.</li>
                <li>Error reports and diagnostic information.</li>
                <li>Security and server logs.</li>
              </ul>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-medium">
                2.5 Communication Information
              </h3>
              <p>
                When you communicate with us through email, contact forms or
                other communication channels, we may retain the messages,
                correspondence and information necessary to respond to your
                requests.
              </p>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              3. How We Use Your Information
            </h2>
            <p>
              We use the information collected for legitimate business and
              operational purposes, including:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Providing, operating and maintaining MaphyAI.</li>
              <li>Creating and managing user accounts.</li>
              <li>Responding to enquiries and service requests.</li>
              <li>Understanding project requirements.</li>
              <li>Communicating with prospective and existing clients.</li>
              <li>Generating AI-powered responses.</li>
              <li>Managing client relationships and project information.</li>
              <li>Maintaining our CRM and lead-management workflows.</li>
              <li>Providing customer support.</li>
              <li>Improving website functionality and user experience.</li>
              <li>
                Detecting, preventing and investigating fraudulent, abusive or
                unauthorised activities.
              </li>
              <li>Maintaining website security.</li>
              <li>Complying with applicable legal obligations.</li>
              <li>Resolving disputes and enforcing applicable agreements.</li>
            </ul>
            <p>
              We do not intentionally collect more personal information than is
              reasonably necessary for the purposes described in this Policy.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              4. AI-Powered Features and Third-Party AI Providers
            </h2>
            <p>
              MaphyAI may provide AI-powered functionality that uses external
              artificial intelligence services.
            </p>
            <p>
              Depending on the feature and model selected, your submitted
              prompts, messages and relevant conversation context may be
              transmitted to AI service providers, including:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Groq.</li>
              <li>Google Gemini.</li>
            </ul>
            <p>
              These providers process the information required to generate AI
              responses and operate their respective services.
            </p>
            <p>Important considerations:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                AI-generated responses may occasionally be inaccurate,
                incomplete or misleading.
              </li>
              <li>
                AI service providers may process information under their own
                terms, privacy policies and data-processing arrangements.
              </li>
              <li>
                Data retention and usage practices can vary depending on the
                provider, API service tier and account configuration.
              </li>
              <li>
                Some AI services may retain limited information for security,
                abuse monitoring or service improvement, depending on their
                applicable terms.
              </li>
              <li>
                We do not guarantee that information submitted to an external AI
                provider will be processed exclusively within India.
              </li>
            </ul>
            <p>
              We recommend that you do not submit highly confidential
              information, account passwords, financial credentials or sensitive
              personal information through AI-powered features.
            </p>
            <p>
              For additional information about AI-related limitations, please
              refer to our AI Usage Disclaimer.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              5. Third-Party Services and Data Processors
            </h2>
            <p>
              To operate MaphyAI and deliver its functionality, we may use
              third-party infrastructure, software and service providers.
            </p>
            <p>Depending on the features enabled, these may include:</p>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse my-4">
                <thead>
                  <tr className="border-b">
                    <th className="py-2 font-semibold">Provider</th>
                    <th className="py-2 font-semibold">Purpose</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  <tr>
                    <td className="py-2">MongoDB</td>
                    <td className="py-2">
                      Database and application data storage
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2">HubSpot</td>
                    <td className="py-2">
                      Contact management and customer relationship management
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2">n8n</td>
                    <td className="py-2">
                      Workflow automation and data processing
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2">Groq</td>
                    <td className="py-2">
                      AI inference and response generation
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2">Google Gemini</td>
                    <td className="py-2">
                      AI inference and response generation
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2">Namecheap</td>
                    <td className="py-2">Website and application hosting</td>
                  </tr>
                  {/* <tr>
                    <td className="py-2">[Other providers, if applicable]</td>
                    <td className="py-2">
                      Authentication, email delivery, analytics or other
                      platform functionality
                    </td>
                  </tr> */}
                </tbody>
              </table>
            </div>
            <p>
              We may share relevant information with these providers only to the
              extent reasonably necessary for the purposes described in this
              Policy, or as otherwise permitted or required by applicable law.
            </p>
            <p>
              Some providers operate independently and may process information
              under their own privacy policies and contractual arrangements.
            </p>
            <p>
              We do not sell your personal information to third parties for
              monetary consideration.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              6. Disclosure of Information
            </h2>
            <p>
              We may disclose personal information in the following
              circumstances:
            </p>
            <p>
              <strong>Service providers:</strong> To infrastructure providers,
              CRM platforms, AI providers and other technology partners that
              help us operate MaphyAI.
            </p>
            <p>
              <strong>Client and project management:</strong> To manage your
              project requests, communicate with you and provide the services
              you have requested.
            </p>
            <p>
              <strong>Legal requirements:</strong> Where disclosure is necessary
              to comply with applicable laws, regulations, legal proceedings or
              valid government requests.
            </p>
            <p>
              <strong>Security and protection:</strong> Where necessary to
              investigate fraud, unauthorised access, security incidents or
              activities that may harm MaphyAI, its users or other parties.
            </p>
            <p>
              <strong>Business changes:</strong> In connection with a potential
              or actual restructuring, transfer or business transaction, subject
              to applicable legal requirements.
            </p>
            <p>
              We do not disclose personal information indiscriminately or for
              purposes unrelated to the operation of our services.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              7. International Data Transfers
            </h2>
            <p>
              Some third-party service providers used by MaphyAI may store or
              process information on servers located outside India.
            </p>
            <p>
              Consequently, your information may be transferred to and processed
              in jurisdictions other than your country of residence.
            </p>
            <p>
              Where such transfers occur, we will take reasonable steps to
              ensure that the processing is subject to appropriate contractual,
              organisational and security safeguards and complies with
              applicable Indian legal requirements.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              8. Data Storage and Retention
            </h2>
            <p>
              We retain personal information only for as long as reasonably
              necessary to fulfil the purposes for which it was collected,
              unless a longer retention period is required or permitted by
              applicable law.
            </p>
            <p>
              Our retention practices may depend on the category of information:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                <strong>Account information:</strong> Retained while your
                account remains active and for a reasonable period thereafter
                where necessary.
              </li>
              <li>
                <strong>Project enquiries:</strong> Retained for communication,
                business development and follow-up purposes.
              </li>
              <li>
                <strong>Client and project records:</strong> Retained for the
                duration of the business relationship and any additional period
                required for contractual, accounting, legal or
                dispute-resolution purposes.
              </li>
              <li>
                <strong>AI conversations:</strong> Retained according to the
                functionality and retention settings of the relevant feature and
                applicable business requirements.
              </li>
              <li>
                <strong>Technical and security logs:</strong> Retained for
                security, troubleshooting, monitoring and legal compliance
                purposes.
              </li>
            </ul>
            <p>
              When personal information is no longer required, we will take
              reasonable steps to delete or anonymise it, subject to applicable
              legal retention requirements, backup procedures and technical
              limitations.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              9. Cookies and Similar Technologies
            </h2>
            <p>
              MaphyAI may use cookies, local storage, session identifiers and
              similar technologies to:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Maintain user sessions.</li>
              <li>Support authentication.</li>
              <li>Remember website preferences.</li>
              <li>Improve website functionality.</li>
              <li>Understand general website usage.</li>
              <li>Support security and performance monitoring.</li>
            </ul>
            <p>
              The types of cookies and technologies used may vary depending on
              the features and third-party services enabled on the website.
            </p>
            <p>For further information, please refer to our Cookie Policy.</p>
            <p>
              You may also manage certain cookies through your browser settings.
              Disabling essential cookies may affect some website functionality.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">10. Data Security</h2>
            <p>
              We take reasonable technical and organisational measures to
              protect personal information against unauthorised access,
              disclosure, alteration, destruction and misuse.
            </p>
            <p>
              Depending on the systems involved, these measures may include:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Access restrictions and authentication controls.</li>
              <li>Secure communication through HTTPS.</li>
              <li>Appropriate database access controls.</li>
              <li>Secure handling of authentication credentials.</li>
              <li>Monitoring and security logging.</li>
              <li>Regular maintenance and updates.</li>
              <li>
                Appropriate safeguards when using third-party service providers.
              </li>
            </ul>
            <p>
              Although we take reasonable precautions, no website, application,
              database or internet transmission can be guaranteed to be
              completely secure.
            </p>
            <p>
              We therefore cannot guarantee absolute protection against every
              possible security incident.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              11. Your Privacy Rights and Choices
            </h2>
            <p>
              Subject to applicable laws and their effective implementation, you
              may contact us to:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                Request information about personal data we hold about you.
              </li>
              <li>Request access to your personal information.</li>
              <li>Request correction or updating of inaccurate information.</li>
              <li>
                Request deletion of personal information where legally
                permissible.
              </li>
              <li>
                Withdraw consent previously provided for applicable processing.
              </li>
              <li>Request closure of your account.</li>
              <li>
                Raise concerns or complaints regarding the handling of your
                personal information.
              </li>
            </ul>
            <p>
              To exercise these options, please contact us using the details
              provided in the Contact and Grievance section.
            </p>
            <p>
              We may request reasonable information to verify your identity
              before processing a privacy-related request.
            </p>
            <p>
              Certain information may need to be retained where required by law,
              for legitimate contractual purposes, security requirements or the
              resolution of disputes.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">12. Children's Privacy</h2>
            <p>
              MaphyAI is intended for adults and professional or business use.
              Our services are not directed towards children under the age of
              18.
            </p>
            <p>
              We do not knowingly intend to collect personal information from
              children under 18 through our services.
            </p>
            <p>
              If we become aware that personal information belonging to a child
              has been collected without the legally required authorisation or
              safeguards, we will take appropriate steps to address the matter,
              including deletion where required by applicable law.
            </p>
            <p>
              A parent or lawful guardian may contact us if they believe that a
              child has provided personal information through MaphyAI.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">13. Third-Party Websites</h2>
            <p>
              Our website may contain links to external websites, services or
              platforms operated by third parties.
            </p>
            <p>
              We are not responsible for the privacy practices, content,
              security or policies of those external services.
            </p>
            <p>
              We encourage you to review the privacy policies of third-party
              websites before providing personal information to them.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              14. Changes to This Privacy Policy
            </h2>
            <p>
              We may update this Privacy Policy from time to time to reflect
              changes in our services, technology, business operations or
              applicable legal requirements.
            </p>
            <p>
              Whenever we make changes, we will update the "Last Updated" date
              displayed at the beginning of this page.
            </p>
            <p>
              Where required by applicable law, we will provide additional
              notice or obtain consent for material changes affecting the
              processing of personal information.
            </p>
            <p>We encourage you to review this page periodically.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              15. Contact and Grievance Redressal
            </h2>
            <p>
              If you have any questions, concerns, requests or complaints
              regarding this Privacy Policy or the handling of your personal
              information, you may contact our designated Grievance Officer.
            </p>
            <div className="space-y-1">
              <p className="font-medium">Grievance Officer / Privacy Contact</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Name: Mahesh Kumar Nayak</li>
                <li>Business / Website: MaphyAI</li>
                <li>Email: {businessEmail}</li>
                <li>
                  Postal Address: CC Colony, North Delhi, Delhi-110007, India
                </li>
                <li>Country: India</li>
              </ul>
            </div>
            <p>
              We will review and address privacy-related complaints and
              grievances within the time prescribed under applicable laws. Where
              the Information Technology (SPDI) Rules, 2011 apply, grievances
              will be addressed within the prescribed period of one month.
            </p>
            <p>
              You may use the above contact information to submit a request
              relating to access, correction, deletion or other applicable
              privacy rights.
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
