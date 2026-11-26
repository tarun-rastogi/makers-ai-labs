import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms and Conditions | Maple AI Technologies",
  description:
    "Read the Terms and Conditions that govern your use of the Maple AI Technologies website and related services.",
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
    title: "1. Acceptance of Terms",
    body: (
      <>
        <p>
          Please read these Terms and Conditions carefully before using{" "}
          <a href="https://www.mapleaitechnologies.com">
            www.mapleaitechnologies.com
          </a>
          , which is operated by Maple AI in the custom software, web, mobile,
          and AI product engineering business.
        </p>
        <p>
          The user must agree and accept all of the Terms and Conditions before
          using Maple AI websites.
        </p>
      </>
    ),
  },
  {
    title: "2. Modifications",
    body: (
      <p>
        Maple AI reserves the right to modify these Terms and Conditions at any
        time without informing the user. Continued use of the website after
        changes are posted constitutes acceptance of the updated Terms and
        Conditions.
      </p>
    ),
  },
  {
    title: "3. Ownership of Website and Content",
    body: (
      <p>
        This website{" "}
        <a href="https://www.mapleaitechnologies.com">
          www.mapleaitechnologies.com
        </a>{" "}
        is owned and operated by Maple AI only. All content present on this site
        is the property of Maple AI, including all graphics, images, logos,
        software, trademarks, video, text, audio, and animation used on this
        site.
      </p>
    ),
  },
  {
    title: "4. Trademarks and Permitted Use",
    body: (
      <>
        <p>
          The Maple AI name and logo are trademarks of Maple AI only. These
          trademarks and logos may not be used in any manner without permission.
        </p>
        <p>
          You may not copy, reproduce, republish, use, adapt, modify, or alter
          the contents of this website without the permission of Maple AI. You
          must not use any contact information and email addresses found on this
          website to send any unsolicited commercial information.
        </p>
      </>
    ),
  },
  {
    title: "5. Third-Party Links",
    body: (
      <p>
        Links to third-party website addresses may be found on this website, and
        we are not responsible for the contents of such sites or any third-party
        website at all. Third-party websites are not under the control of Maple
        AI. You access such other sites via the links contained on this website
        at your own risk.
      </p>
    ),
  },
  {
    title: "6. Disclaimer of Liability for Downloads",
    body: (
      <p>
        Maple AI shall have no responsibility for any damage to your computer
        system or loss of data that results from the download of any information
        from this site.
      </p>
    ),
  },
  {
    title: "7. Contact Us",
    body: (
      <p>
        For more details, please contact us at{" "}
        <a href="mailto:hello@mapleaitechnologies.com">
          hello@mapleaitechnologies.com
        </a>{" "}
        or visit our{" "}
        <Link href="/contact">Contact</Link> page.
      </p>
    ),
  },
];

export default function TermsAndConditionsPage() {
  return (
    <div className="relative overflow-x-clip">
      <section className="mx-auto maple-content-width px-4 pb-8 pt-16 sm:px-6 md:pt-20">
        <p className="maple-section-eyebrow">Legal</p>
        <h1 className="maple-section-heading mt-4 max-w-[720px]">
          <span className="block text-[22px] leading-tight sm:text-[28px] md:text-[34px] lg:text-[40px] lg:leading-[46px]">
            Terms and Conditions
          </span>
        </h1>
        <p className="maple-section-body mt-6 max-w-3xl">
          These Terms and Conditions explain the rules for using the Maple AI
          website and related online materials.
        </p>
        <p className="mt-6 inline-flex items-center gap-2 text-[13px] font-medium text-[#62748E] sm:text-[14px]">
          <CalendarIcon className="shrink-0 text-[#1447E6]" />
          <span>Last Updated on November 25, 2026</span>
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
              &quot;we&quot;, &quot;us&quot;).
            </p>
            <p>
              By accessing or using this website, you agree to these Terms and
              Conditions. If you do not agree, please do not use the site.
            </p>

            {sections.map((section) => (
              <section key={section.title} className="space-y-4 pt-4">
                <h2 className="maple-section-heading text-[18px] sm:text-[20px] md:text-[22px]">
                  {section.title}
                </h2>
                <div className="maple-privacy-section space-y-4">
                  {section.body}
                </div>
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
