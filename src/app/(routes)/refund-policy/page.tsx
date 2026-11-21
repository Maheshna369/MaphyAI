import { legalDates } from "@/lib/legal";
import React from "react";

const page = () => {
  const refundPolicyDates = legalDates.refundPolicy;
  const { effectiveDate, lastUpdated } = refundPolicyDates;

  const frontendUri = process.env.NEXT_PUBLIC_FRONTEND_URI || "";
  const businessEmail = process.env.NEXT_PUBLIC_BUSINESS_EMAIL || "";

  return (
    <main className="min-h-screen px-4 py-16">
      <article className="mx-auto max-w-3xl">
        {/* Page Header */}
        <header className="mb-10">
          <h1 className="text-4xl font-bold">
            Refund &amp; Cancellation Policy
          </h1>
          <p className="mt-3 text-sm text-gray-500">
            Effective Date: {effectiveDate}
          </p>
          <p className="text-sm text-gray-500">Last Updated: {lastUpdated}</p>
        </header>

        {/* Complete Refund & Cancellation Policy */}
        <div className="space-y-8 leading-7">
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">1. Introduction</h2>
            <p>Welcome to MaphyAI.</p>
            <p>
              This Refund &amp; Cancellation Policy explains the conditions
              under which clients may request cancellations or refunds for
              development services and other paid services offered through
              MaphyAI.
            </p>
            <p>MaphyAI is operated by Mahesh Kumar Nayak, based in India.</p>
            <p>
              Because our primary services involve custom website development,
              software development, SaaS solutions, AI integrations and other
              project-based work, refund eligibility depends on the project
              stage, work already completed, agreed milestones and any approved
              third-party expenses.
            </p>
            <p>
              We aim to maintain a fair and transparent cancellation and refund
              process while protecting the legitimate interests of both clients
              and MaphyAI.
            </p>
            <p>
              This Policy should be read together with our Terms &amp;
              Conditions and any project-specific Service Agreement or Statement
              of Work (SOW).
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">2. Scope of This Policy</h2>
            <p>
              This Policy applies to payments made for services offered directly
              by MaphyAI, including:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Website development.</li>
              <li>Web application development.</li>
              <li>E-commerce development.</li>
              <li>Custom software and SaaS development.</li>
              <li>AI development and integrations.</li>
              <li>API and third-party service integrations.</li>
              <li>
                Technical consulting and other agreed development services.
              </li>
              <li>Maintenance and support services, where offered.</li>
            </ul>
            <p>
              Submitting a project enquiry or contacting us through the website
              does not create a payment obligation.
            </p>
            <p>
              A refund or cancellation request is relevant only when a payment
              has been made or a paid service engagement has otherwise been
              agreed upon.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              3. General Refund Principles
            </h2>
            <p>
              All refund and cancellation requests will be assessed fairly,
              taking into account:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>The terms agreed upon before the project commenced.</li>
              <li>The amount already paid.</li>
              <li>The development work completed.</li>
              <li>The project milestones delivered and accepted.</li>
              <li>Third-party expenses authorised by the client.</li>
              <li>Any outstanding contractual obligations.</li>
              <li>
                Applicable consumer protection and other legal requirements.
              </li>
            </ul>
            <p>
              We do not automatically forfeit all advance payments merely
              because a client requests cancellation.
            </p>
            <p>
              Similarly, cancellation does not automatically entitle a client to
              a full refund for development work already completed and
              delivered.
            </p>
            <p>
              Any deduction from a potential refund must have a reasonable and
              documented basis, be consistent with the applicable agreement and
              comply with applicable law.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              4. Cancellation Before Project Commencement
            </h2>
            <p>
              A client may request cancellation before development work begins
              by contacting us through our official communication channels.
            </p>
            <p>
              Where the project has not commenced and no approved third-party
              expenses have been incurred:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                The client will generally be eligible for a full refund of the
                amount paid.
              </li>
              <li>
                We will verify the payment and cancellation request before
                processing the refund.
              </li>
            </ul>
            <p>
              If the client has expressly approved third-party purchases or
              expenses before commencement, any actual, documented and
              non-recoverable costs may be considered when calculating the
              refund, to the extent permitted by applicable law.
            </p>
            <p>
              We will not deduct arbitrary administrative or cancellation fees
              that were not properly disclosed and agreed upon.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              5. Cancellation After Development Has Started
            </h2>
            <p>
              Custom development projects involve time, resources, planning,
              design, implementation and testing.
            </p>
            <p>
              If a client requests cancellation after work has commenced, the
              refundable amount will be calculated based on:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                The value of development work completed up to the cancellation
                date.
              </li>
              <li>Completed project milestones.</li>
              <li>Any deliverables already provided.</li>
              <li>
                Third-party expenses previously authorised by the client that
                cannot reasonably be recovered.
              </li>
              <li>Payments already received against those obligations.</li>
            </ul>
            <p>
              Where work is priced through milestones, the agreed milestone
              pricing will generally be used.
            </p>
            <p>
              Where the project is priced on an hourly or time-and-materials
              basis, the agreed rates and recorded work will be considered.
            </p>
            <p>
              Any remaining unearned balance, after accounting for legitimate
              amounts due, will be refunded where applicable.
            </p>
            <p>
              We will provide an explanation of the calculation if a refund is
              requested.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              6. Completed and Delivered Milestones
            </h2>
            <p>
              Payments attributable to milestones that have been completed and
              delivered will generally not be refundable solely because the
              client subsequently changes their mind or no longer requires the
              work.
            </p>
            <p>
              However, this does not remove any legal right or contractual
              remedy that may apply if the delivered service is materially
              deficient, does not meet the agreed specifications or otherwise
              breaches applicable contractual obligations.
            </p>
            <p>
              Where a genuine issue is reported, we may first offer an
              appropriate correction, revision or other reasonable resolution in
              accordance with the project agreement and applicable law.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              7. Third-Party Costs and Expenses
            </h2>
            <p>
              Development projects may require services or resources provided by
              external companies.
            </p>
            <p>These may include:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Domain registrations.</li>
              <li>Website hosting.</li>
              <li>Cloud infrastructure.</li>
              <li>Premium plugins and software licences.</li>
              <li>Paid APIs and external integrations.</li>
              <li>
                Stock assets, templates, fonts and other licensed resources.
              </li>
              <li>Other client-approved third-party services.</li>
            </ul>
            <p>
              Where such expenses have been expressly approved by the client and
              incurred specifically for the project, they may be excluded from a
              refund to the extent that they are genuinely non-recoverable and
              the exclusion is permitted by applicable law.
            </p>
            <p>
              Where possible, transferable licences, accounts or purchased
              assets will be handed over to the client according to the
              applicable agreement.
            </p>
            <p>
              We will not charge clients for unauthorised third-party purchases.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              8. Cancellation by MaphyAI
            </h2>
            <p>
              In certain circumstances, MaphyAI may become unable to continue or
              complete an agreed project.
            </p>
            <p>
              This may occur due to unforeseen technical limitations, resource
              constraints, operational circumstances or other reasonable causes.
            </p>
            <p>
              If MaphyAI initiates cancellation without a breach by the client:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>The client will be informed about the cancellation.</li>
              <li>
                We will assess the work completed and the deliverables already
                provided.
              </li>
              <li>
                Any amount paid for services that will not be performed will be
                refunded, subject to the agreed project terms and applicable
                law.
              </li>
              <li>
                Where appropriate, the client may be offered the option of
                receiving completed work or another mutually agreed resolution.
              </li>
            </ul>
            <p>
              We will not retain payment for services that have neither been
              performed nor otherwise become payable under the applicable
              agreement.
            </p>
            <p>
              Any cancellation charges imposed on a client will be subject to
              applicable legal requirements, including rules concerning
              equivalent cancellation charges where applicable.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              9. Project Delays and Client Inactivity
            </h2>
            <p>
              Project delivery may be affected when a client does not provide
              required information, feedback, approvals, content, credentials or
              other necessary materials.
            </p>
            <p>In these circumstances, MaphyAI may:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Notify the client about the pending requirements.</li>
              <li>Pause the affected development work.</li>
              <li>Revise the project timeline by mutual agreement.</li>
              <li>
                Discuss an appropriate revised scope or delivery schedule.
              </li>
            </ul>
            <p>
              If the client remains unresponsive for an extended period, we may
              suspend or terminate the project after reasonable notice.
            </p>
            <p>
              Any subsequent refund request will be assessed according to the
              work completed, outstanding obligations, approved expenses and the
              applicable project agreement.
            </p>
            <p>
              Client inactivity alone does not automatically result in
              forfeiture of the entire amount paid.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              10. Changes in Project Requirements
            </h2>
            <p>
              Requests to change the original project scope, introduce
              additional features or modify approved specifications are not
              automatically treated as cancellation requests.
            </p>
            <p>Such changes may affect:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Project pricing.</li>
              <li>Delivery timelines.</li>
              <li>Development effort.</li>
              <li>Third-party expenses.</li>
              <li>Existing project milestones.</li>
            </ul>
            <p>
              Where additional work is requested, we will communicate any
              revised cost and timeline before proceeding.
            </p>
            <p>
              Additional charges will be payable only in accordance with the
              mutually agreed revised scope or project documentation.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              11. Duplicate or Incorrect Payments
            </h2>
            <p>
              Where a client accidentally makes a duplicate payment or pays an
              incorrect amount, the client may contact us with the relevant
              transaction details.
            </p>
            <p>
              After verifying the transaction, any confirmed duplicate or excess
              payment will be returned to the original payment source wherever
              reasonably possible.
            </p>
            <p>
              We may request reasonable supporting information to verify the
              payment.
            </p>
            <p>
              Clients should not share passwords, CVV codes, OTPs or full
              payment card details when submitting a refund request.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              12. Recurring Services and Maintenance
            </h2>
            <p>
              Where MaphyAI offers recurring services such as website
              maintenance, hosting management or ongoing support:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                Cancellation of a recurring service should be requested before
                the next scheduled billing period.
              </li>
              <li>
                Cancellation will generally prevent future renewals after the
                effective cancellation date.
              </li>
              <li>
                Any refund for an already-paid billing period will be governed
                by the terms disclosed when the service was purchased and
                applicable legal requirements.
              </li>
              <li>
                Separately purchased third-party subscriptions may remain
                subject to the provider's own cancellation and refund
                conditions.
              </li>
            </ul>
            <p>
              The specific billing cycle, renewal terms and refund eligibility
              will be communicated before a recurring service is purchased.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              13. Non-Refundable Circumstances
            </h2>
            <p>
              Subject to applicable law and the terms of the relevant agreement,
              a refund will generally not be available solely because:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                A client changes their mind after completed work has been
                delivered.
              </li>
              <li>A client no longer requires the agreed service.</li>
              <li>
                A client requests features that were not included in the
                original project scope.
              </li>
              <li>
                A client fails to provide required content, feedback or
                approvals.
              </li>
              <li>
                A third-party service or licence was purchased with the client's
                prior approval and is genuinely non-recoverable.
              </li>
              <li>
                A client decides not to use an already delivered and completed
                service.
              </li>
            </ul>
            <p>
              These circumstances do not prevent a refund or other remedy where
              required by law, where MaphyAI has materially failed to meet its
              contractual obligations, or where otherwise agreed in writing.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              14. How to Request a Cancellation or Refund
            </h2>
            <p>
              To request a cancellation or refund, contact us through our
              official support email.
            </p>
            <p>Please include the following information:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Your full name.</li>
              <li>Registered email address or contact details.</li>
              <li>Project name or project reference number.</li>
              <li>Invoice or transaction reference, if available.</li>
              <li>Amount paid.</li>
              <li>Date of payment.</li>
              <li>Reason for requesting cancellation or refund.</li>
            </ul>
            <p>
              Our team may request additional information where reasonably
              necessary to verify the request and review the applicable project
              arrangements.
            </p>
            <p>
              Submitting a request does not automatically guarantee approval of
              the requested refund. Every request will be assessed based on the
              circumstances and applicable terms and laws.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              15. Refund Approval and Processing Time
            </h2>
            <p>
              Once a refund request has been reviewed and approved, we aim to
              initiate the refund within 7 business days, or within any shorter
              period required by applicable law.
            </p>
            <p>
              Refunds will generally be processed through the original payment
              method.
            </p>
            <p>
              The actual time required for the refunded amount to appear in the
              client's bank account or payment instrument may depend on:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>The payment gateway.</li>
              <li>The issuing bank.</li>
              <li>The payment network.</li>
              <li>UPI or card-processing arrangements.</li>
              <li>Other relevant financial institutions.</li>
            </ul>
            <p>
              Where a payment provider requires additional verification, we may
              request reasonable information to complete the process.
            </p>
            <p>
              We will communicate material delays or issues where reasonably
              practicable.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              16. Payment Disputes and Chargebacks
            </h2>
            <p>
              If you believe that a payment was charged incorrectly, duplicated
              or processed without authorisation, please contact us using our
              official support details.
            </p>
            <p>
              We will investigate the matter and attempt to resolve legitimate
              payment concerns.
            </p>
            <p>
              Where a payment was made through a third-party payment gateway,
              the gateway's applicable dispute-resolution and chargeback
              procedures may also apply.
            </p>
            <p>
              Nothing in this Policy prevents a client from exercising any
              applicable statutory rights or using the dispute-resolution
              mechanisms available through their bank, payment provider or
              competent legal authority.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              17. Consumer Rights and Applicable Laws
            </h2>
            <p>
              This Policy is intended to operate in accordance with applicable
              Indian laws, including the Consumer Protection Act, 2019, the
              Consumer Protection (E-Commerce) Rules, 2020, where applicable,
              and other relevant regulations.
            </p>
            <p>Nothing in this Policy is intended to:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Exclude a refund or remedy required by applicable law.</li>
              <li>Limit statutory consumer rights.</li>
              <li>Permit unfair or unreasonable cancellation charges.</li>
              <li>
                Remove legal remedies available in cases of deficient services
                or contractual breaches.
              </li>
            </ul>
            <p>
              Where any provision of this Policy conflicts with a mandatory
              legal requirement, the applicable legal requirement will prevail.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              18. Changes to This Policy
            </h2>
            <p>
              We may update this Refund &amp; Cancellation Policy from time to
              time to reflect changes in our services, business practices,
              payment arrangements or applicable legal requirements.
            </p>
            <p>
              Any revised version will be published on this page with an updated
              "Last Updated" date.
            </p>
            <p>
              We encourage clients to review this Policy before making a payment
              or entering into a new service agreement.
            </p>
            <p>
              Changes will not retrospectively remove rights or obligations that
              have already accrued under an existing agreement, except where
              permitted by applicable law or mutually agreed.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">19. Contact Information</h2>
            <p>
              For cancellation requests, refund enquiries or payment-related
              concerns, please contact us.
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
              For general contractual questions, please refer to our Terms &amp;
              Conditions.
            </p>
            <p>
              For privacy-related requests, please refer to our Privacy Policy.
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
