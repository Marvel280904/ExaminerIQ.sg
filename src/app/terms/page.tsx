import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "ExaminerIQ Terms of Service — rules and conditions for using our AI-powered A-Level essay assessment platform.",
  alternates: {
    canonical: "https://examineriq.sg/terms",
  },
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-white pt-24 pb-20 px-6 md:px-24">
      <article className="container mx-auto max-w-3xl text-base leading-relaxed">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
          Terms of Service
        </h1>
        <p className="text-slate-400 text-sm mb-10">
          Last updated: 6 February 2025
        </p>

        <section className="space-y-4">
          <h2 className="text-xl font-bold mt-10">1. Agreement to Terms</h2>
          <p>
            By accessing or using ExaminerIQ at{" "}
            <Link href="https://examineriq.sg" className="text-[#15C39A]">
              examineriq.sg
            </Link>{" "}
            (the &quot;Service&quot;), you agree to be bound by these Terms of
            Service (&quot;Terms&quot;). If you do not agree to these Terms, do
            not use the Service.
          </p>
          <p>
            ExaminerIQ is operated by ExaminerIQ (&quot;we&quot;, &quot;us&quot;,
            &quot;our&quot;). We reserve the right to update these Terms at any
            time. Continued use of the Service after changes constitutes
            acceptance of the revised Terms.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold mt-10">
            2. Description of Service
          </h2>
          <p>
            ExaminerIQ is an AI-powered essay assessment platform that provides
            feedback on A-Level essays aligned to UK exam board mark schemes
            (Cambridge CIE, Edexcel, AQA, and OCR). The Service uses a
            multi-agent AI architecture to analyse essays across Assessment
            Objectives (AO1&ndash;AO4) and generate detailed feedback reports.
          </p>
          <p>
            <strong>Important:</strong> ExaminerIQ is a formative assessment
            tool designed to support learning. It does not replace official
            examination, teacher assessment, or professional academic advice.
            Feedback is AI-generated and may not always be accurate. Grades and
            scores are indicative estimates, not official marks.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold mt-10">3. Eligibility</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              You must be at least 13 years old to use the Service.
            </li>
            <li>
              If you are between 13 and 16, you must have parental or guardian
              consent to use the Service.
            </li>
            <li>
              You must provide accurate information when creating an account.
            </li>
            <li>
              You are responsible for maintaining the security of your account
              credentials.
            </li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold mt-10">
            4. Plans, Pricing, and Payments
          </h2>

          <h3 className="text-lg font-semibold mt-6">4.1 Free Plan (Explorer)</h3>
          <ul className="list-disc pl-6 space-y-2">
            <li>3 essay submissions per month.</li>
            <li>Access to all supported exam boards.</li>
            <li>AO-by-AO scoring and basic improvement tips.</li>
            <li>No credit card required.</li>
          </ul>

          <h3 className="text-lg font-semibold mt-6">4.2 Paid Plan (Scholar)</h3>
          <ul className="list-disc pl-6 space-y-2">
            <li>$5.00 USD per month, billed monthly.</li>
            <li>Unlimited essay submissions.</li>
            <li>
              Detailed examiner reports, improvement tracking, priority
              processing, and personalised action plans.
            </li>
          </ul>

          <h3 className="text-lg font-semibold mt-6">4.3 Daily Submission Limit</h3>
          <p>
            All users are subject to a daily limit of 10 essay submissions per
            day. This limit resets at 3:00 PM SGT (Singapore Time) daily. This
            limit is enforced to ensure service quality and may be adjusted at
            our discretion.
          </p>

          <h3 className="text-lg font-semibold mt-6">4.4 Billing and Cancellation</h3>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              Scholar subscriptions are billed monthly in advance. You may cancel at any time.
            </li>
            <li>
              Upon cancellation, you retain access to Scholar features until the
              end of your current billing period.
            </li>
            <li>
              We do not offer refunds for partial billing periods, except where
              required by applicable law.
            </li>
            <li>
              We reserve the right to change pricing with 30 days&apos; notice.
              Price changes do not apply to the current billing period.
            </li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold mt-10">5. Token Rewards System</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              Tokens are earned through activities including profile completion,
              regular essay submissions, referrals, and hitting improvement
              milestones.
            </li>
            <li>
              Tokens can be redeemed for bonus essay submissions, premium
              features, and priority processing.
            </li>
            <li>
              Tokens have no monetary value and cannot be exchanged for cash,
              transferred to other users, or refunded.
            </li>
            <li>
              We reserve the right to modify the token system, including earning
              rates and redemption options, at any time with reasonable notice.
            </li>
            <li>
              Abuse of the token system (e.g. creating multiple accounts for
              referral bonuses) may result in token forfeiture and account
              suspension.
            </li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold mt-10">6. Acceptable Use</h2>
          <p>You agree not to:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              Submit content that is illegal, harmful, threatening, abusive,
              defamatory, or otherwise objectionable.
            </li>
            <li>
              Submit essays that you do not have the right to submit (e.g.
              copyrighted works by others without permission).
            </li>
            <li>
              Use the Service to generate content for the purpose of academic
              dishonesty or plagiarism. ExaminerIQ is a feedback and learning
              tool — not an essay writing service.
            </li>
            <li>
              Attempt to reverse-engineer, decompile, or extract the AI models,
              prompts, or algorithms underlying the Service.
            </li>
            <li>
              Use automated scripts, bots, or scrapers to access the Service.
            </li>
            <li>
              Circumvent usage limits, rate limiting, or access controls.
            </li>
            <li>
              Create multiple accounts to abuse the free tier or token system.
            </li>
            <li>
              Resell, redistribute, or commercially exploit the Service or its
              outputs without our written permission.
            </li>
          </ul>
          <p>
            We reserve the right to suspend or terminate accounts that violate
            these terms.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold mt-10">
            7. Intellectual Property
          </h2>

          <h3 className="text-lg font-semibold mt-6">7.1 Your Content</h3>
          <p>
            You retain ownership of the essays you submit. By submitting an
            essay, you grant us a limited, non-exclusive licence to process it
            through our AI system for the purpose of generating your feedback
            report. We do not claim ownership of your essays.
          </p>

          <h3 className="text-lg font-semibold mt-6">7.2 Our Content</h3>
          <p>
            The Service, including its design, code, AI models, feedback
            templates, branding, and documentation, is owned by ExaminerIQ and
            protected by intellectual property laws. You may not copy,
            reproduce, or distribute any part of the Service without our written
            permission.
          </p>

          <h3 className="text-lg font-semibold mt-6">7.3 Feedback Reports</h3>
          <p>
            AI-generated feedback reports are provided for your personal
            educational use. You may share your own reports (e.g. with teachers
            or tutors) but may not commercially redistribute them.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold mt-10">
            8. Disclaimers and Limitations
          </h2>

          <h3 className="text-lg font-semibold mt-6">8.1 AI-Generated Content</h3>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              Feedback is generated by AI and may contain inaccuracies, errors,
              or inconsistencies.
            </li>
            <li>
              Scores and band grades are indicative estimates and do not
              guarantee any particular result in official examinations.
            </li>
            <li>
              The Service should be used as a supplementary learning tool
              alongside teacher feedback and official exam preparation.
            </li>
          </ul>

          <h3 className="text-lg font-semibold mt-6">
            8.2 Disclaimer of Warranties
          </h3>
          <p>
            The Service is provided &quot;as is&quot; and &quot;as
            available&quot; without warranties of any kind, express or implied,
            including but not limited to implied warranties of merchantability,
            fitness for a particular purpose, accuracy, or non-infringement. We
            do not warrant that the Service will be uninterrupted, error-free,
            or secure.
          </p>

          <h3 className="text-lg font-semibold mt-6">
            8.3 Limitation of Liability
          </h3>
          <p>
            To the maximum extent permitted by law, ExaminerIQ and its
            officers, directors, employees, and agents shall not be liable for
            any indirect, incidental, special, consequential, or punitive
            damages, or any loss of profits, data, use, or goodwill, arising
            out of or related to your use of the Service, regardless of the
            theory of liability.
          </p>
          <p>
            Our total aggregate liability for all claims related to the Service
            shall not exceed the amount you paid us in the 12 months preceding
            the claim, or $50 USD, whichever is greater.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold mt-10">9. Account Termination</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              You may delete your account at any time through your account
              settings.
            </li>
            <li>
              We may suspend or terminate your account if you violate these
              Terms, abuse the Service, or engage in fraudulent activity.
            </li>
            <li>
              Upon termination, your access to the Service will cease and your
              data will be deleted in accordance with our{" "}
              <Link href="/privacy" className="text-[#15C39A]">
                Privacy Policy
              </Link>
              .
            </li>
            <li>
              Sections of these Terms that by their nature should survive
              termination (including intellectual property, disclaimers, and
              limitations of liability) shall survive.
            </li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold mt-10">10. Indemnification</h2>
          <p>
            You agree to indemnify and hold harmless ExaminerIQ and its
            officers, directors, employees, and agents from any claims,
            liabilities, damages, losses, or expenses (including reasonable
            legal fees) arising out of your use of the Service, your violation
            of these Terms, or your violation of any rights of a third party.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold mt-10">
            11. Governing Law and Disputes
          </h2>
          <p>
            These Terms are governed by and construed in accordance with the
            laws of Singapore. Any disputes arising from these Terms or your
            use of the Service shall be resolved exclusively in the courts of
            Singapore.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold mt-10">12. Changes to Terms</h2>
          <p>
            We may update these Terms from time to time. We will notify you of
            material changes by posting the updated Terms on this page and
            updating the &quot;Last updated&quot; date. For significant changes
            affecting your rights, we will also notify you by email if you have
            an account. Your continued use of the Service after changes
            constitutes acceptance of the updated Terms.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold mt-10">13. Severability</h2>
          <p>
            If any provision of these Terms is held to be invalid or
            unenforceable, the remaining provisions shall continue in full force
            and effect. The invalid provision shall be modified to the minimum
            extent necessary to make it valid and enforceable.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold mt-10">14. Contact Us</h2>
          <p>
            If you have questions about these Terms, contact us at:
          </p>
          <ul className="list-none pl-0 space-y-1">
            <li>
              <strong>Email:</strong>{" "}
              <a href="mailto:legal@examineriq.sg" className="text-[#15C39A]">
                legal@examineriq.sg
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
