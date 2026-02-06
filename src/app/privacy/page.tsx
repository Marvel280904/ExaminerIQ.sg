import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "ExaminerIQ Privacy Policy — how we collect, use, store, and protect your personal data and essay submissions.",
  alternates: {
    canonical: "https://examineriq.sg/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-white pt-24 pb-20 px-6 md:px-24">
      <article className="container mx-auto max-w-3xl text-base leading-relaxed">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
          Privacy Policy
        </h1>
        <p className="text-slate-400 text-sm mb-10">
          Last updated: 6 February 2025
        </p>

        <section className="space-y-4">
          <h2 className="text-xl font-bold mt-10">1. Who We Are</h2>
          <p>
            ExaminerIQ (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) operates
            the website at{" "}
            <Link href="https://examineriq.sg" className="text-[#15C39A]">
              examineriq.sg
            </Link>{" "}
            and provides an AI-powered essay assessment platform designed for
            A-Level students. This Privacy Policy explains how we collect, use,
            share, and protect your information when you use our Service.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold mt-10">
            2. Information We Collect
          </h2>

          <h3 className="text-lg font-semibold mt-6">
            2.1 Information You Provide
          </h3>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Account information</strong> — email address, display
              name, exam board preference, target subjects, and target grades
              when you create an account.
            </li>
            <li>
              <strong>Essay submissions</strong> — essay text, essay questions,
              and selected exam board/subject that you submit for assessment.
            </li>
            <li>
              <strong>Payment information</strong> — if you subscribe to the
              Scholar plan, payment is processed by our third-party payment
              processor. We do not store your full credit card number.
            </li>
            <li>
              <strong>Communications</strong> — messages you send us through
              support channels or feedback forms.
            </li>
          </ul>

          <h3 className="text-lg font-semibold mt-6">
            2.2 Information Collected Automatically
          </h3>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Usage data</strong> — pages visited, features used,
              submission frequency, and interaction patterns.
            </li>
            <li>
              <strong>Device and browser data</strong> — IP address, browser
              type, operating system, screen resolution, and referring URL.
            </li>
            <li>
              <strong>Cookies and similar technologies</strong> — we use
              essential cookies for authentication and session management, and
              analytics cookies to understand how our Service is used. See
              Section 7 for details.
            </li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold mt-10">
            3. How We Use Your Information
          </h2>
          <p>We use your information to:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Provide the Service</strong> — process your essay
              submissions through our AI assessment agents, generate
              AO1&ndash;AO4 feedback reports, and deliver your results.
            </li>
            <li>
              <strong>Track your progress</strong> — store your submission
              history and scores so you can compare performance across attempts.
            </li>
            <li>
              <strong>Manage your account</strong> — authenticate your identity,
              manage your subscription, and process token rewards.
            </li>
            <li>
              <strong>Improve the Service</strong> — analyse aggregated,
              anonymised usage patterns to improve assessment quality, accuracy,
              and features.
            </li>
            <li>
              <strong>Communicate with you</strong> — send service
              notifications, respond to support requests, and (with your
              consent) send product updates.
            </li>
            <li>
              <strong>Enforce our terms</strong> — detect abuse, prevent fraud,
              and enforce our Terms of Service and usage limits.
            </li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold mt-10">
            4. Essay Data and AI Processing
          </h2>
          <p>
            This section is especially important to students using our Service:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              Your essays are processed by our multi-agent AI system solely to
              generate your feedback report.
            </li>
            <li>
              <strong>
                We do not use your essays to train or fine-tune our AI models.
              </strong>
            </li>
            <li>
              Essay text is transmitted securely (encrypted in transit and at
              rest) to our AI processing infrastructure.
            </li>
            <li>
              Your essays and feedback reports are stored in your account for
              your progress tracking purposes.
            </li>
            <li>
              You may delete individual submissions or your entire account at
              any time, which permanently removes your essay data from our
              systems.
            </li>
            <li>
              We may use aggregated, anonymised data (e.g. average score
              distributions by subject) for service improvement. This data
              cannot be traced back to you or your essays.
            </li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold mt-10">
            5. How We Share Your Information
          </h2>
          <p>
            We do not sell your personal data. We share information only in the
            following circumstances:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Service providers</strong> — third-party providers that
              help us operate the Service, including cloud hosting, payment
              processing, email delivery, and analytics. These providers are
              contractually bound to use your data only to provide services to
              us.
            </li>
            <li>
              <strong>AI processing</strong> — your essay text is sent to our AI
              infrastructure partners for assessment processing. These partners
              are bound by data processing agreements and do not retain your
              data after processing.
            </li>
            <li>
              <strong>Legal compliance</strong> — when required by law, court
              order, or government request, or to protect our rights, safety, or
              property.
            </li>
            <li>
              <strong>Business transfers</strong> — in connection with a merger,
              acquisition, or sale of assets, your data may be transferred to
              the successor entity.
            </li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold mt-10">6. Data Retention</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Account data</strong> — retained while your account is
              active and for 30 days after deletion to allow recovery.
            </li>
            <li>
              <strong>Essay submissions and reports</strong> — retained in your
              account until you delete them, or until 30 days after account
              deletion.
            </li>
            <li>
              <strong>Usage and analytics data</strong> — retained in anonymised
              form for up to 24 months.
            </li>
            <li>
              <strong>Payment records</strong> — retained as required by
              applicable tax and financial regulations.
            </li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold mt-10">7. Cookies</h2>
          <p>We use the following types of cookies:</p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse mt-4">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left py-2 pr-4 font-semibold text-slate-900">
                    Type
                  </th>
                  <th className="text-left py-2 pr-4 font-semibold text-slate-900">
                    Purpose
                  </th>
                  <th className="text-left py-2 font-semibold text-slate-900">
                    Duration
                  </th>
                </tr>
              </thead>
              <tbody className="text-slate-600">
                <tr className="border-b border-slate-100">
                  <td className="py-2 pr-4">Essential</td>
                  <td className="py-2 pr-4">
                    Authentication, session management, security
                  </td>
                  <td className="py-2">Session / 30 days</td>
                </tr>
                <tr className="border-b border-slate-100">
                  <td className="py-2 pr-4">Functional</td>
                  <td className="py-2 pr-4">
                    Preferences (exam board, theme)
                  </td>
                  <td className="py-2">1 year</td>
                </tr>
                <tr className="border-b border-slate-100">
                  <td className="py-2 pr-4">Analytics</td>
                  <td className="py-2 pr-4">
                    Anonymised usage metrics
                  </td>
                  <td className="py-2">12 months</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            You can manage cookie preferences through your browser settings.
            Disabling essential cookies may prevent the Service from functioning
            correctly.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold mt-10">8. Data Security</h2>
          <p>
            We implement industry-standard security measures to protect your
            data, including:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>TLS encryption for all data in transit.</li>
            <li>AES-256 encryption for data at rest.</li>
            <li>
              Access controls limiting employee access to personal data on a
              need-to-know basis.
            </li>
            <li>Regular security reviews and vulnerability assessments.</li>
          </ul>
          <p>
            No system is 100% secure. If you discover a security vulnerability,
            please contact us at{" "}
            <a href="mailto:security@examineriq.sg" className="text-[#15C39A]">
              security@examineriq.sg
            </a>
            .
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold mt-10">
            9. Children&apos;s Privacy
          </h2>
          <p>
            ExaminerIQ is designed for A-Level students, who are typically aged
            16&ndash;19. We do not knowingly collect personal information from
            children under 13. If you are under 13, please do not use the
            Service. If you are between 13 and 16, please use the Service only
            with parental or guardian consent. If we learn we have collected data
            from a child under 13, we will delete it promptly.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold mt-10">10. Your Rights</h2>
          <p>
            Depending on your jurisdiction, you may have the following rights
            regarding your personal data:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Access</strong> — request a copy of the personal data we
              hold about you.
            </li>
            <li>
              <strong>Rectification</strong> — request correction of inaccurate
              data.
            </li>
            <li>
              <strong>Erasure</strong> — request deletion of your data (you can
              also delete your account directly).
            </li>
            <li>
              <strong>Portability</strong> — request your data in a
              machine-readable format.
            </li>
            <li>
              <strong>Objection</strong> — object to processing of your data for
              specific purposes.
            </li>
            <li>
              <strong>Withdraw consent</strong> — withdraw consent for optional
              data processing (e.g. marketing emails) at any time.
            </li>
          </ul>
          <p>
            To exercise any of these rights, contact us at{" "}
            <a href="mailto:privacy@examineriq.sg" className="text-[#15C39A]">
              privacy@examineriq.sg
            </a>
            . We will respond within 30 days.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold mt-10">
            11. International Data Transfers
          </h2>
          <p>
            Your data may be processed in countries outside your country of
            residence, including Singapore and the United States, where our
            servers and AI processing infrastructure are located. We ensure
            appropriate safeguards are in place for international transfers,
            including standard contractual clauses where required.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold mt-10">
            12. Changes to This Policy
          </h2>
          <p>
            We may update this Privacy Policy from time to time. We will notify
            you of material changes by posting the updated policy on this page
            and updating the &quot;Last updated&quot; date. For significant
            changes, we will also notify you by email if you have an account.
            Your continued use of the Service after changes constitutes
            acceptance of the updated policy.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold mt-10">13. Contact Us</h2>
          <p>
            If you have questions about this Privacy Policy or our data
            practices, contact us at:
          </p>
          <ul className="list-none pl-0 space-y-1">
            <li>
              <strong>Email:</strong>{" "}
              <a
                href="mailto:privacy@examineriq.sg"
                className="text-[#15C39A]"
              >
                privacy@examineriq.sg
              </a>
            </li>
            <li>
              <strong>Website:</strong>{" "}
              <Link href="/" className="text-[#15C39A]">
                examineriq.sg
              </Link>
            </li>
          </ul>
        </section>
      </article>
    </main>
  );
}
