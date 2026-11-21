import { legalDates } from "@/lib/legal";
import React from "react";

const page = () => {
  const grievanceRedressalDates = legalDates.grievancePolicy;
  const { effectiveDate, lastUpdated } = grievanceRedressalDates;

  const frontendUri = process.env.NEXT_PUBLIC_FRONTEND_URI || "";
  const businessEmail = process.env.NEXT_PUBLIC_BUSINESS_EMAIL || "";
  return (
    <main className="min-h-screen px-4 py-16">
      <article className="mx-auto max-w-3xl">
        {/* Page Header */}
        <header className="mb-10">
          <h1 className="text-4xl font-bold">Grievance Redressal Policy</h1>
          <p className="mt-3 text-sm text-gray-500">
            Effective Date: {effectiveDate}
          </p>
          <p className="text-sm text-gray-500">Last Updated: {lastUpdated}</p>
        </header>

        {/* Complete Grievance Redressal Policy */}
        <div className="space-y-8 leading-7">
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">1. Introduction</h2>
            <p>
              At MaphyAI, we aim to provide reliable website functionality,
              AI-powered features and professional development services.
            </p>
            <p>
              We recognise that users and clients may occasionally experience
              problems, have concerns or wish to raise complaints regarding our
              website, services, payments or handling of personal information.
            </p>
            <p>
              This Grievance Redressal Policy explains how you can submit a
              complaint, how we review grievances and how you can contact the
              person responsible for addressing them.
            </p>
            <p>MaphyAI is operated by Mahesh Kumar Nayak, based in India.</p>
            <p>
              We are committed to handling complaints fairly, transparently and
              within the timeframes prescribed by applicable laws.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">2. Scope of This Policy</h2>
            <p>This Policy applies to complaints and grievances relating to:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Website functionality and technical issues.</li>
              <li>User registration, authentication and account access.</li>
              <li>AI-powered features and chatbot interactions.</li>
              <li>Personal information and privacy-related concerns.</li>
              <li>Project enquiries and development services.</li>
              <li>
                Project delivery, service quality and contractual concerns.
              </li>
              <li>Payment processing, billing and refund requests.</li>
              <li>
                Unauthorised account access or suspected security incidents.
              </li>
              <li>Any other concern relating to MaphyAI or its services.</li>
            </ul>
            <p>
              This Policy applies to visitors, registered users, prospective
              clients and existing clients who interact with MaphyAI.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              3. Designated Grievance Officer
            </h2>
            <p>
              For the purpose of receiving and addressing grievances, MaphyAI
              designates the following individual as its Grievance Officer and
              Privacy Contact.
            </p>
            <div className="space-y-1">
              <p className="font-medium">Grievance Officer Details</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Name: Mahesh Kumar Nayak</li>
                <li>Designation: Grievance Officer &amp; Privacy Contact</li>
                <li>Business / Brand: MaphyAI</li>
                <li>Email Address: {businessEmail}</li>
                <li>Contact Number: +91 8658533493</li>
                <li>
                  Postal Address: CC Colony, North Delhi, Delhi-110007, India
                </li>
                <li>Country: India</li>
              </ul>
            </div>
            <p>
              The designated Grievance Officer is responsible for receiving
              complaints, reviewing relevant information, coordinating
              appropriate action and communicating resolutions to complainants.
            </p>
            <p>
              You may contact the Grievance Officer using the details above for
              privacy-related requests, consumer complaints, service disputes
              and other concerns relating to MaphyAI.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              4. How to Submit a Grievance
            </h2>
            <p>
              You may submit a grievance by sending an email to our official
              support address:
            </p>
            <p>
              <strong>Email:</strong> {businessEmail}
            </p>
            <p>
              To help us investigate and resolve your complaint, please include
              the following information:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Your full name.</li>
              <li>Your registered email address, if applicable.</li>
              <li>
                Your project reference, account identifier or transaction
                reference, where relevant.
              </li>
              <li>A clear description of the issue.</li>
              <li>The date on which the issue occurred.</li>
              <li>Any relevant supporting documents or screenshots.</li>
              <li>The resolution or action you are requesting.</li>
            </ul>
            <p>
              Providing complete information helps us identify the issue and
              respond more effectively.
            </p>
            <p>
              Please do not include passwords, OTPs, CVV codes, complete payment
              card details or other confidential authentication credentials in
              your complaint.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              5. Categories of Grievances
            </h2>

            <div className="space-y-2">
              <h3 className="text-xl font-medium">
                5.1 Privacy and Personal Data Complaints
              </h3>
              <p>
                You may contact us if you believe that your personal information
                has been:
              </p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Collected or processed improperly.</li>
                <li>Used for purposes that were not adequately disclosed.</li>
                <li>Disclosed without an appropriate legal basis.</li>
                <li>Stored longer than reasonably necessary.</li>
                <li>
                  Processed in a manner inconsistent with our Privacy Policy or
                  applicable law.
                </li>
              </ul>
              <p>You may also submit requests concerning:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Access to personal information.</li>
                <li>Correction of inaccurate information.</li>
                <li>
                  Deletion of personal information where legally permissible.
                </li>
                <li>Account closure.</li>
                <li>Withdrawal of consent where applicable.</li>
                <li>Other privacy rights available under applicable laws.</li>
              </ul>
              <p>
                Privacy-related complaints will be reviewed by the designated
                Grievance Officer or Privacy Contact.
              </p>
              <p>Please refer to our Privacy Policy for further information.</p>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-medium">
                5.2 Account and Technical Complaints
              </h3>
              <p>You may contact us regarding:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Account registration problems.</li>
                <li>Login or authentication issues.</li>
                <li>Unexpected account restrictions.</li>
                <li>Website errors or performance problems.</li>
                <li>AI chatbot functionality.</li>
                <li>Unauthorised access or suspicious account activity.</li>
                <li>Other technical issues affecting your use of MaphyAI.</li>
              </ul>
              <p>
                Please provide relevant error messages, timestamps and
                non-sensitive screenshots wherever possible.
              </p>
              <p>
                We may request additional information when necessary to
                investigate a technical issue.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-medium">
                5.3 Service and Project Complaints
              </h3>
              <p>Existing clients may submit complaints regarding:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Development work not matching agreed specifications.</li>
                <li>Delayed deliverables.</li>
                <li>Incomplete project milestones.</li>
                <li>Communication or support concerns.</li>
                <li>Disagreements concerning agreed project requirements.</li>
                <li>Other concerns arising from a development engagement.</li>
              </ul>
              <p>
                We will review the relevant project proposal, Statement of Work,
                Service Agreement, communication records and deliverables before
                determining an appropriate resolution.
              </p>
              <p>
                Where necessary, we may propose corrective work, clarification
                of requirements, a revised delivery arrangement or another
                mutually acceptable resolution.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-medium">
                5.4 Payment and Refund Complaints
              </h3>
              <p>You may contact us if you experience:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Duplicate payments.</li>
                <li>Incorrect charges.</li>
                <li>Unrecognised transactions.</li>
                <li>Refund processing delays.</li>
                <li>Payment gateway errors.</li>
                <li>
                  Disagreements regarding an invoice or agreed payment
                  milestone.
                </li>
              </ul>
              <p>
                Please provide the relevant transaction reference, payment date
                and amount.
              </p>
              <p>
                We will verify the payment against the available transaction and
                invoice records before taking appropriate action.
              </p>
              <p>
                Refund eligibility and cancellation arrangements will be
                assessed according to our Refund &amp; Cancellation Policy and
                the applicable Project Agreement.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-medium">
                5.5 Security-Related Complaints
              </h3>
              <p>
                If you suspect unauthorised access to your account, exposure of
                personal information or another security-related issue, please
                contact us immediately.
              </p>
              <p>
                We will review the information, investigate the incident and
                take reasonable steps to protect affected accounts, data and
                services.
              </p>
              <p>
                Please do not disclose sensitive security credentials when
                reporting an incident.
              </p>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              6. Grievance Handling Procedure
            </h2>
            <p>After receiving a complaint, we generally follow these steps:</p>
            <p>
              <strong>Step 1 — Receipt of Complaint</strong>
              <br />
              We receive your complaint through our designated communication
              channel.
            </p>
            <p>
              <strong>Step 2 — Acknowledgement</strong>
              <br />
              We acknowledge receipt and, where applicable, provide a complaint
              reference or confirmation for future communication.
            </p>
            <p>
              <strong>Step 3 — Initial Review</strong>
              <br />
              We examine the complaint to understand the nature of the issue and
              determine what information or investigation may be necessary.
            </p>
            <p>
              <strong>Step 4 — Investigation</strong>
              <br />
              Where appropriate, we review relevant account records, project
              documentation, payment information, technical logs or other
              available evidence.
            </p>
            <p>
              <strong>Step 5 — Resolution</strong>
              <br />
              We determine an appropriate response based on the facts,
              applicable agreements and relevant legal requirements.
            </p>
            <p>
              <strong>Step 6 — Communication</strong>
              <br />
              We communicate the outcome or status of the complaint to the
              complainant through the provided contact details.
            </p>
            <p>
              Where a complaint requires additional investigation, we will
              provide reasonable updates, subject to applicable statutory
              deadlines.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              7. Acknowledgement and Resolution Timeline
            </h2>
            <p>We aim to acknowledge complaints within 48 hours of receipt.</p>
            <p>
              For complaints covered by the Consumer Protection (E-Commerce)
              Rules, 2020, the prescribed requirements include:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                Acknowledging receipt of a consumer complaint within 48 hours.
              </li>
              <li>
                Redressing the complaint within one month from the date of
                receipt.
              </li>
            </ul>
            <p>
              Where Rule 5(9) of the Information Technology (SPDI) Rules, 2011
              applies, grievances relating to information processing must be
              redressed expeditiously and within one month of receipt.
            </p>
            <p>
              Other complaints will be reviewed and addressed as promptly as
              reasonably practicable, taking into account their nature and
              complexity.
            </p>
            <p>
              Where a different or shorter statutory timeframe applies, the
              applicable legal requirement will prevail.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              8. Verification and Additional Information
            </h2>
            <p>
              To protect users and prevent unauthorised disclosure of personal
              or account information, we may request reasonable information to
              verify the identity or authority of a complainant.
            </p>
            <p>Verification may involve confirming:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>The email address associated with an account.</li>
              <li>An account or project reference.</li>
              <li>A transaction or invoice reference.</li>
              <li>Other reasonably necessary identifying information.</li>
            </ul>
            <p>
              We will not ask you to disclose your account password, OTP, CVV or
              full payment card details to verify a grievance.
            </p>
            <p>
              If the information supplied is insufficient to investigate a
              complaint, we may contact you to request additional details.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              9. Confidentiality and Handling of Complaints
            </h2>
            <p>
              We handle grievance information with reasonable care and use it
              only to the extent necessary to:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Review and investigate complaints.</li>
              <li>Verify the identity of complainants.</li>
              <li>
                Communicate with relevant service providers where necessary.
              </li>
              <li>Resolve disputes and payment concerns.</li>
              <li>Maintain appropriate complaint records.</li>
              <li>Meet legal and regulatory obligations.</li>
            </ul>
            <p>
              Complaint-related personal information may be processed or shared
              with relevant third-party providers where necessary and legally
              permitted.
            </p>
            <p>
              Our handling of personal information is further explained in our
              Privacy Policy.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              10. Escalation of Unresolved Complaints
            </h2>
            <p>
              If you are dissatisfied with the response received, you may
              request that the Grievance Officer review the matter again by
              replying to the existing complaint correspondence.
            </p>
            <p>
              Please include your original complaint reference and explain why
              you believe the matter has not been adequately addressed.
            </p>
            <p>
              Where the complaint remains unresolved, you may also approach an
              appropriate external authority or dispute-resolution mechanism
              available under applicable law.
            </p>

            <div className="space-y-2">
              <p className="font-medium">Consumer Protection Complaints</p>
              <p>
                Consumers may approach the Government of India's National
                Consumer Helpline for assistance with consumer-related
                grievances.
              </p>
              <p>
                <strong>National Consumer Helpline:</strong>
                <br />
                Website:{" "}
                <a
                  href="https://consumerhelpline.gov.in/"
                  className="text-blue-600 underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  https://consumerhelpline.gov.in/
                </a>
              </p>
              <p>
                Eligible consumers may also pursue remedies before the
                appropriate Consumer Disputes Redressal Commission in accordance
                with applicable law.
              </p>
            </div>

            <div className="space-y-2">
              <p className="font-medium">Personal Data Protection Complaints</p>
              <p>
                Once the relevant provisions of the Digital Personal Data
                Protection Act, 2023 become effective, individuals may exercise
                their applicable rights and pursue grievances through the
                mechanisms established under that Act.
              </p>
              <p>
                Under Section 13, a Data Principal must first have an
                opportunity to use the Data Fiduciary's internal grievance
                redressal mechanism before approaching the Data Protection Board
                of India.
              </p>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">11. Complaint Records</h2>
            <p>
              We may maintain records of complaints and their resolution for
              purposes including:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Monitoring complaint handling.</li>
              <li>Investigating recurring problems.</li>
              <li>Improving website functionality and services.</li>
              <li>Maintaining relevant business and legal records.</li>
              <li>
                Demonstrating compliance with applicable legal requirements.
              </li>
            </ul>
            <p>
              Complaint records will be retained only for periods reasonably
              necessary for the relevant purposes or as required by applicable
              law.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              12. No Waiver of Statutory Rights
            </h2>
            <p>
              This Policy does not restrict or exclude any statutory rights,
              legal remedies or protections available to users or consumers
              under applicable Indian laws.
            </p>
            <p>
              Nothing in this Policy prevents a complainant from approaching a
              competent authority, consumer commission or other legally
              recognised dispute-resolution body where permitted by law.
            </p>
            <p>
              Where any provision of this Policy conflicts with a mandatory
              legal requirement, the applicable law will prevail.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              13. Changes to This Policy
            </h2>
            <p>
              We may update this Grievance Redressal Policy from time to time to
              reflect changes in our services, complaint-handling procedures or
              applicable legal requirements.
            </p>
            <p>
              Any revised version will be published on this page along with an
              updated "Last Updated" date.
            </p>
            <p>
              We encourage users and clients to review this page periodically.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">14. Contact Information</h2>
            <p>
              For any grievance or complaint concerning MaphyAI, please contact:
            </p>
            <div className="space-y-1">
              <p className="font-medium">MaphyAI</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Legal Operator: Mahesh Kumar Nayak</li>
                <li>Grievance Officer: Mahesh Kumar Nayak</li>
                <li>Designation: Grievance Officer &amp; Privacy Contact</li>
                <li>Website: {frontendUri}</li>
                <li>Official Email: {businessEmail}</li>
                <li>Contact Number: {businessEmail}</li>
                <li>
                  Business Address: CC Colony, North Delhi, Delhi-110007, India
                </li>
                <li>Country: India</li>
              </ul>
            </div>
            <p>
              We will review your complaint and take appropriate action in
              accordance with applicable laws and the procedures described in
              this Policy.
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
