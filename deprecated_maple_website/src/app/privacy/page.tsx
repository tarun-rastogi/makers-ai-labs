import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | Maple AI Technologies",
  description:
    "Learn how Maple AI Technologies collects, uses, discloses, and protects your personal information when you visit our website or use our services.",
};

function CalendarIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect
        x="3"
        y="5"
        width="18"
        height="16"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="M3 10h18"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M8 3v4M16 3v4"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

const sections: {
  title: string;
  body: ReactNode;
}[] = [
  {
    title: "1. Who We Are",
    body: (
      <>
        <p>
          Maple AI helps businesses automate workflows and customer interactions
          using leading automation, AI tools, and other third-party
          integrations.
        </p>
        <p>
          We act as a service provider and data processor for our clients —
          helping them set up, manage, and optimize their automation systems
          securely and ethically.
        </p>
      </>
    ),
  },
  {
    title: "2. Information We Collect",
    body: (
      <>
        <p>
          We collect the following types of information depending on how you
          interact with us:
        </p>
        <h3>A. Information You Provide</h3>
        <ul>
          <li>
            <strong>Contact information:</strong> Name, email address, phone
            number, company name, and job title.
          </li>
          <li>
            <strong>Business details:</strong> Information shared during
            consultations or project discussions.
          </li>
          <li>
            <strong>Account details:</strong> Login credentials (if you create
            an account on our platform).
          </li>
          <li>
            <strong>Payment information:</strong> Billing details for invoicing
            purposes (processed securely via third-party payment providers).
          </li>
        </ul>
        <h3>B. Information Collected Automatically</h3>
        <p>When you visit our website:</p>
        <ul>
          <li>IP address and browser type</li>
          <li>Device and operating system information</li>
          <li>Pages viewed, time spent, and referring URLs</li>
          <li>Cookies and similar tracking technologies (see Section 7)</li>
        </ul>
        <h3>C. Information From Third-Party Integrations</h3>
        <p>
          If you connect or authorize us to access third-party tools for
          automation setup, we may access limited data necessary to configure
          and operate workflows. This data is only used for the purpose of
          providing and maintaining the agreed services.
        </p>
      </>
    ),
  },
  {
    title: "3. How We Use Your Information",
    body: (
      <>
        <p>We use your data to:</p>
        <ul>
          <li>Provide and maintain our services</li>
          <li>Communicate with you about projects, proposals, or updates</li>
          <li>Process payments and invoices</li>
          <li>Improve our website, workflows, and customer experience</li>
          <li>Ensure compliance with legal obligations</li>
          <li>Detect and prevent fraud or misuse</li>
        </ul>
        <p>We do not sell or rent your personal data to any third party.</p>
      </>
    ),
  },
  {
    title: "4. How We Share Your Information",
    body: (
      <>
        <p>We may share your information with:</p>
        <ul>
          <li>
            <strong>Service Providers:</strong> Trusted partners that help us
            operate (e.g., hosting, payment, email, or analytics providers).
          </li>
          <li>
            <strong>Third-Party Tools:</strong> Only when explicitly authorized
            by you (e.g., connecting third-party accounts for automation).
          </li>
          <li>
            <strong>Legal Authorities:</strong> If required by law, regulation,
            or court order.
          </li>
        </ul>
        <p>
          All third-party partners are bound by strict confidentiality and data
          protection obligations.
        </p>
      </>
    ),
  },
  {
    title: "5. Data Retention",
    body: (
      <>
        <p>We retain your data only as long as necessary:</p>
        <ul>
          <li>To provide our services</li>
          <li>To comply with legal or tax obligations</li>
          <li>To resolve disputes or enforce agreements</li>
        </ul>
        <p>
          Once no longer needed, your data is securely deleted or anonymized.
        </p>
      </>
    ),
  },
  {
    title: "6. Data Security",
    body: (
      <>
        <p>
          We implement industry-standard measures to protect your data,
          including:
        </p>
        <ul>
          <li>Encryption (in transit and at rest)</li>
          <li>Access control and authentication systems</li>
          <li>Regular audits and monitoring</li>
        </ul>
        <p>
          While we strive for the highest level of security, no online
          transmission is completely risk-free. You share information with us at
          your own discretion.
        </p>
      </>
    ),
  },
  {
    title: "7. Cookies and Tracking Technologies",
    body: (
      <>
        <p>We use cookies and similar technologies to:</p>
        <ul>
          <li>Analyze website performance</li>
          <li>Improve user experience</li>
          <li>Personalize content and communication</li>
        </ul>
        <p>
          You can control or disable cookies through your browser settings.
          However, some features of our website may not function properly
          without them.
        </p>
      </>
    ),
  },
  {
    title: "8. Your Data Rights",
    body: (
      <>
        <p>Depending on your location, you may have rights to:</p>
        <ul>
          <li>Access the personal data we hold about you</li>
          <li>Request correction or deletion of your data</li>
          <li>Withdraw consent at any time</li>
          <li>Object to certain processing activities</li>
          <li>Request data portability</li>
        </ul>
        <p>
          To exercise your rights, email us at{" "}
          <a href="mailto:hello@mapleaitechnologies.com">
            hello@mapleaitechnologies.com
          </a>
          .
        </p>
      </>
    ),
  },
  {
    title: "9. International Data Transfers",
    body: (
      <>
        <p>
          If you are located outside India, your data may be transferred to and
          processed in countries where our servers or partners operate. We
          ensure that all transfers comply with applicable data protection laws
          and adequate safeguards.
        </p>
      </>
    ),
  },
  {
    title: "10. Third-Party Links",
    body: (
      <>
        <p>
          Our website may contain links to external websites or tools. We are
          not responsible for the privacy practices or content of those
          third-party sites. Please review their respective privacy policies
          before interacting with them.
        </p>
      </>
    ),
  },
  {
    title: "11. Updates to This Policy",
    body: (
      <>
        <p>
          We may update this Privacy Policy periodically to reflect changes in
          our practices or for legal reasons. The updated version will be posted
          on this page with a new “Last Updated” date.
        </p>
      </>
    ),
  },
  {
    title: "12. Contact Us",
    body: (
      <>
        <p>
          If you have any questions about this Privacy Policy or how we handle
          your data, please contact us at{" "}
          <a href="mailto:hello@mapleaitechnologies.com">
            hello@mapleaitechnologies.com
          </a>
          .
        </p>
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="relative overflow-x-clip">
      <section className="mx-auto maple-content-width px-4 pb-8 pt-16 sm:px-6 md:pt-20">
        <p className="maple-section-eyebrow">Legal</p>
        <h1 className="maple-section-heading mt-4 max-w-[720px]">
          <span className="block text-[22px] leading-tight sm:text-[28px] md:text-[34px] lg:text-[40px] lg:leading-[46px]">
            Our Privacy Policy
          </span>
        </h1>
        <p className="maple-section-body mt-6 max-w-3xl">
          Our Privacy Policy explains how we safeguard your information. Your
          privacy is our top priority.
        </p>
        <p className="mt-6 inline-flex items-center gap-2 text-[13px] font-medium text-[#62748E] sm:text-[14px]">
          <CalendarIcon className="shrink-0 text-[#1447E6]" />
          <span>Last Updated on November 1, 2025</span>
        </p>
      </section>

      <section className="mx-auto maple-content-width px-4 pb-24 sm:px-6">
        <article className="rounded-2xl border border-slate-200/80 bg-white/75 p-6 shadow-sm backdrop-blur-sm sm:p-8 md:p-10">
          <div className="maple-privacy-prose max-w-none space-y-5 text-[14px] leading-[26px] text-[#475569] sm:text-[15px] sm:leading-[28px] md:text-[16px]">
            <p>
              Welcome to Maple AI. This website,{" "}
              <a
                href="https://mapleaitechnologies.com"
                className="font-semibold text-[#1447E6] underline-offset-4 hover:underline"
              >
                mapleaitechnologies.com
              </a>
              , is run by Maple AI Technologies (&quot;Maple AI&quot;,
              &quot;we&quot;, &quot;us&quot;). Maple AI is the brand of Maple AI
              Technologies.
            </p>
            <p>
              This Privacy Policy explains how we collect, use, disclose, and
              protect your personal information when you visit our website{" "}
              <a
                href="https://www.mapleaitechnologies.com"
                className="font-semibold text-[#1447E6] underline-offset-4 hover:underline"
              >
                www.mapleaitechnologies.com
              </a>{" "}
              or use our services.
            </p>
            <p>
              By using our website or services, you agree to the terms of this
              Privacy Policy.
            </p>

            {sections.map((section) => (
              <section key={section.title} className="space-y-4 pt-4">
                <h2 className="maple-section-heading text-[18px] sm:text-[20px] md:text-[22px]">
                  {section.title}
                </h2>
                <div className="maple-privacy-section space-y-4">{section.body}</div>
              </section>
            ))}
          </div>

          <div className="mt-10 border-t border-slate-200 pt-8">
            <Link
              href="/contact"
              className="maple-outline-btn inline-flex rounded-full px-5 py-2.5 text-[13px] font-semibold leading-5 sm:px-6 sm:py-3 sm:text-[14px]"
            >
              Contact Us
            </Link>
          </div>
        </article>
      </section>
    </div>
  );
}
