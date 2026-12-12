import { createFileRoute } from "@tanstack/react-router";
import { FinnWorkspace, finnWorkspaceHead } from "@/components/finn/workspace";

export const Route = createFileRoute("/terms")({
  head: () => finnWorkspaceHead("Terms of use"),
  component: TermsPage,
});

function TermsPage() {
  return (
    <FinnWorkspace>
      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <p className="ff-eyebrow"><span /> Foundry Finn</p>
        <h1 className="ff-workspace-title mt-3">Terms of use</h1>
        <p className="mt-3 text-sm text-muted">Effective date: December 11, 2026</p>

        <p className="mt-8 leading-7">
          These Terms of Use ("Terms") govern your access to Foundry Finn, including its public
          pages, account workspace, report-generation features, saved reports, and launch checklist.
          The service is operated by <strong>Think Tank Solutions AI</strong> ("we", "us", or the
          "Operator"). By using Foundry Finn, you agree to these Terms. Do not use the service if
          you do not agree.
        </p>

        <section className="mt-9 space-y-3">
          <h2 className="text-xl font-semibold">1. What Foundry Finn provides</h2>
          <p className="leading-7">
            Foundry Finn is an AI-assisted business-planning tool. You provide a skill or business
            idea, a U.S. ZIP code, and a startup-budget selection. The service uses those inputs to
            create a business-planning report and provides tools to save, retrieve, download, and
            work through launch steps.
          </p>
          <p className="leading-7">
            The service is currently offered without a charge through the Foundry Finn app. We may
            add, change, or discontinue features. Any future paid feature will be presented with
            its applicable price and terms before you are asked to purchase it.
          </p>
        </section>

        <section className="mt-9 space-y-3">
          <h2 className="text-xl font-semibold">2. Accounts and security</h2>
          <p className="leading-7">
            You are responsible for providing accurate account information, keeping your sign-in
            credentials secure, and activity that occurs through your account. Notify us through
            the contact form if you believe someone has accessed your account without permission.
            We may restrict or suspend access when reasonably necessary to protect the service,
            users, or third parties, or to comply with law.
          </p>
        </section>

        <section className="mt-9 space-y-3">
          <h2 className="text-xl font-semibold">3. Your information and content</h2>
          <p className="leading-7">
            You remain responsible for the information you submit, including ensuring that you have
            the right to provide it. You retain whatever rights you hold in your inputs. You grant
            Think Tank Solutions AI a limited, non-exclusive permission to process, transmit to
            service providers, store, and display those inputs and the resulting report as needed
            to operate, secure, and provide Foundry Finn.
          </p>
          <p className="leading-7">
            Foundry Finn and its underlying software, design, branding, and materials remain the
            property of the Operator or its licensors. These Terms do not transfer ownership of the
            service or its branding to you.
          </p>
        </section>

        <section className="mt-9 space-y-3">
          <h2 className="text-xl font-semibold">4. AI-generated reports and important decisions</h2>
          <p className="leading-7">
            Reports are generated with AI and may contain errors, outdated information, omissions,
            estimates, or suggestions that do not fit your circumstances. Similar inputs may produce
            similar or different outputs for different users. We do not guarantee that a report is
            unique, complete, accurate, current, or suitable for a particular business.
          </p>
          <p className="leading-7">
            Foundry Finn is a planning and educational aid, not legal, tax, accounting, financial,
            investment, lending, insurance, employment, or other professional advice. It does not
            create a professional-client relationship. Before relying on information about permits,
            licensing, taxes, employment, contracts, local rules, market demand, or pricing, verify
            it with the relevant official source or a qualified professional.
          </p>
          <p className="leading-7">
            You are responsible for your business decisions, filings, customer relationships,
            compliance obligations, expenses, and results. We do not promise that using Foundry
            Finn will establish a business, attract customers, generate revenue, or produce any
            particular outcome.
          </p>
        </section>

        <section className="mt-9 space-y-3">
          <h2 className="text-xl font-semibold">5. Acceptable use</h2>
          <p className="leading-7">You agree not to:</p>
          <ul className="list-disc space-y-2 pl-6 leading-7">
            <li>Use the service for unlawful, deceptive, abusive, or fraudulent activity.</li>
            <li>Attempt to gain unauthorized access to accounts, systems, data, or infrastructure.</li>
            <li>Interfere with service operation, security, or availability.</li>
            <li>Submit content that you do not have the right to use or that violates another person's rights.</li>
            <li>Copy, resell, or commercially exploit the service itself without written permission.</li>
          </ul>
        </section>

        <section className="mt-9 space-y-3">
          <h2 className="text-xl font-semibold">6. Third-party services and downloads</h2>
          <p className="leading-7">
            Sign-in, hosting, database storage, AI generation, and optional service emails rely on
            third-party providers. Their services may be subject to separate terms and privacy
            practices, and we are not responsible for services outside our control. Foundry Finn
            reports may be downloaded as HTML files. You are responsible for the security and
            handling of files after they are saved to your device or shared.
          </p>
        </section>

        <section className="mt-9 space-y-3">
          <h2 className="text-xl font-semibold">7. Availability and changes</h2>
          <p className="leading-7">
            We work to keep Foundry Finn available, but do not promise uninterrupted or error-free
            operation. We may update, suspend, or discontinue all or part of the service when
            reasonably necessary. We may update these Terms as the service changes. The effective
            date at the top of this page identifies the current version.
          </p>
        </section>

        <section className="mt-9 space-y-3">
          <h2 className="text-xl font-semibold">8. Disclaimers and limits</h2>
          <p className="leading-7">
            To the extent permitted by applicable law, Foundry Finn is provided "as is" and "as
            available", without warranties that cannot lawfully be excluded. To the extent
            permitted by law, the Operator will not be liable for indirect, incidental, special,
            consequential, exemplary, or punitive damages, or for lost profits, revenue, data, or
            business opportunities arising from use of the service. Nothing in these Terms limits
            liability or consumer rights that cannot be limited under applicable law.
          </p>
        </section>

        <section className="mt-9 space-y-3">
          <h2 className="text-xl font-semibold">9. Privacy and contact</h2>
          <p className="leading-7">
            Our handling of account and report information is described in the
            {" "}
            <a className="underline" href="/privacy">Foundry Finn Privacy Policy</a>.
            {" "}
            For questions about these Terms, account access, or a privacy request, use the
            {" "}
            <a className="underline" href="https://thinktanksolutionsai.cloud/#connect">
              Think Tank Solutions AI contact form
            </a>
            {" "}
            and select Foundry Finn. Do not include your password in a message.
          </p>
          <p className="leading-7">
            These Terms are subject to applicable law, including mandatory consumer protections.
            Any provision that cannot be enforced in a particular location will be applied only to
            the extent permitted there; the remaining provisions will continue to apply.
          </p>
        </section>

        <p className="mt-10 border-t border-border pt-5 text-sm text-muted">
          Questions about how information is used? Read the <a className="underline" href="/privacy">Privacy Policy</a>.
        </p>
      </article>
    </FinnWorkspace>
  );
}
