import { createFileRoute } from "@tanstack/react-router";
import { FinnWorkspace, finnWorkspaceHead } from "@/components/finn/workspace";

export const Route = createFileRoute("/privacy")({
  head: () => finnWorkspaceHead("Privacy policy"),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <FinnWorkspace>
      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <p className="ff-eyebrow"><span /> Foundry Finn</p>
        <h1 className="ff-workspace-title mt-3">Privacy policy</h1>
        <p className="mt-3 text-sm text-muted">Effective date: December 11, 2026</p>

        <p className="mt-8 leading-7">
          This policy explains how <strong>Think Tank Solutions AI</strong> ("we", "us", or the
          "Operator") handles information when you visit or use Foundry Finn, including its
          business-planning workspace, saved reports, and launch checklist.
        </p>

        <section className="mt-9 space-y-3">
          <h2 className="text-xl font-semibold">1. Information we collect</h2>
          <p className="leading-7">
            <strong>Account and sign-in information.</strong> When you create or use an account, the
            authentication service processes your name, email address, account identifier, and
            authentication records. Sign-in records can include session identifiers, session
            expiration, IP address, and browser or device user-agent information. If you choose a
            third-party sign-in option such as Google or X, the identity provider and authentication
            broker process the information needed to complete that sign-in.
          </p>
          <p className="leading-7">
            <strong>Business-planning information.</strong> We process the skill or business idea,
            U.S. ZIP code, and startup-budget selection that you submit. We also store the resulting
            report, including its title and structured plan content, under your account so that you
            can retrieve it later. The launch checklist can store progress associated with your
            account.
          </p>
          <p className="leading-7">
            <strong>Support and inquiry information.</strong> When you contact Think Tank Solutions AI
            through its contact form, the information you submit there, such as your name, email,
            project selection, and message, is processed to respond to the inquiry.
          </p>
          <p className="leading-7">
            <strong>Service and security information.</strong> Hosting, authentication, and database
            services may process technical request information needed to operate, secure, diagnose,
            and protect the service.
          </p>
        </section>

        <section className="mt-9 space-y-3">
          <h2 className="text-xl font-semibold">2. How we use information</h2>
          <ul className="list-disc space-y-2 pl-6 leading-7">
            <li>Create and secure your account and maintain your sign-in session.</li>
            <li>Use the skill, ZIP code, and budget you provide to generate a localized business plan.</li>
            <li>Save, display, retrieve, and allow you to download your report and checklist progress.</li>
            <li>Respond to support, privacy, and other inquiries.</li>
            <li>Maintain service reliability, investigate abuse, and protect the service and its users.</li>
            <li>Send service-related messages when an email feature is enabled for your account.</li>
          </ul>
        </section>

        <section className="mt-9 space-y-3">
          <h2 className="text-xl font-semibold">3. AI-assisted plan generation</h2>
          <p className="leading-7">
            To generate a plan, Foundry Finn sends the skill or business idea, ZIP code, and budget
            you submit, together with the instructions needed to create the report, to the AI
            generation service configured by Think Tank Solutions AI. The plan-generation request
            does not intentionally include your account name or email address. The resulting report
            is returned to Foundry Finn and saved to your account.
          </p>
          <p className="leading-7">
            AI service providers process information under their own service terms and privacy
            practices. Their processing, security, and retention practices may differ from ours.
            Do not submit passwords, payment-card details, government identifiers, or other
            information that is not needed to describe your business idea.
          </p>
        </section>

        <section className="mt-9 space-y-3">
          <h2 className="text-xl font-semibold">4. Service providers and disclosures</h2>
          <p className="leading-7">
            We use service providers to operate Foundry Finn. Depending on the feature used, these
            include Vercel for application hosting and deployment; a hosted PostgreSQL database
            provider for account and report storage; Better Auth and an authentication broker for
            account sessions and federated sign-in; Google or X when you choose one of those
            providers; the AI generation provider configured for report creation; and Resend when
            the service's email-delivery feature is enabled.
          </p>
          <p className="leading-7">
            These providers receive information needed to perform the service they supply. We may
            also disclose information when reasonably necessary to comply with law, respond to
            valid legal process, protect the rights or safety of users or the Operator, investigate
            abuse, or protect the security of the service. We do not publish private account reports
            as public sample reports.
          </p>
        </section>

        <section className="mt-9 space-y-3">
          <h2 className="text-xl font-semibold">5. Storage, retention, and deletion requests</h2>
          <p className="leading-7">
            Account records, authentication records, saved reports, and checklist progress are kept
            in the service's configured database. We retain information for as long as it is needed
            to provide and secure the service, respond to requests, and meet applicable legal
            obligations. Infrastructure providers may retain backup copies under their own backup
            and recovery schedules. Foundry Finn does not currently provide a self-service account
            deletion control or publish a fixed deletion timetable.
          </p>
          <p className="leading-7">
            You may request access to, correction of, or deletion of information associated with
            your account. Use the
            {" "}
            <a className="underline" href="https://thinktanksolutionsai.cloud/#connect">
              Think Tank Solutions AI contact form
            </a>
            {" "}
            and select Foundry Finn. Identify the request as a privacy request and include the
            email address associated with your account. Do not send your password. We will review
            and handle the request under applicable law and may need to verify your identity.
          </p>
          <p className="leading-7">
            A report you download is saved as a file on your device. After download, that local copy
            is under your control; deleting an online account or report does not automatically
            remove copies already downloaded or shared by you.
          </p>
        </section>

        <section className="mt-9 space-y-3">
          <h2 className="text-xl font-semibold">6. Cookies and session technologies</h2>
          <p className="leading-7">
            Foundry Finn uses essential session and authentication technologies to keep you signed
            in, protect account actions, and complete sign-in flows. Blocking these technologies may
            prevent account features from working. Third-party sign-in providers may also use their
            own cookies or similar technologies during authentication.
          </p>
        </section>

        <section className="mt-9 space-y-3">
          <h2 className="text-xl font-semibold">7. Security</h2>
          <p className="leading-7">
            We use account authentication, server-side access checks, and managed infrastructure
            to protect information. No website, database, or transmission method can be guaranteed
            to be completely secure. Protect your password and sign out on shared devices.
          </p>
        </section>

        <section className="mt-9 space-y-3">
          <h2 className="text-xl font-semibold">8. Children</h2>
          <p className="leading-7">
            Foundry Finn is a business-planning service and is not designed for children under 13.
            We do not knowingly ask children under 13 to create accounts. Contact us through the
            form above if you believe a child under 13 has provided account information.
          </p>
        </section>

        <section className="mt-9 space-y-3">
          <h2 className="text-xl font-semibold">9. Changes and contact</h2>
          <p className="leading-7">
            We may update this policy when the service or its data practices change. The effective
            date at the top of this page identifies the current version. For questions or privacy
            requests, contact Think Tank Solutions AI through the
            {" "}
            <a className="underline" href="https://thinktanksolutionsai.cloud/#connect">
              parent-site contact form
            </a>
            {" "}
            and select Foundry Finn.
          </p>
        </section>

        <p className="mt-10 border-t border-border pt-5 text-sm text-muted">
          Read the <a className="underline" href="/terms">Foundry Finn Terms of Use</a>.
        </p>
      </article>
    </FinnWorkspace>
  );
}
