import type { Metadata } from "next";

import { LegalPage } from "@/components/legal/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How MediaConvert collects, uses and protects your information.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage title="Privacy Policy" updatedAt="June 10, 2026">
      <p>
        This Privacy Policy explains how MediaConvert (&quot;we&quot;, &quot;us&quot;) handles
        information when you use our website to convert and download media from supported
        platforms.
      </p>

      <h2>Information We Collect</h2>
      <ul>
        <li>
          <strong>Submitted URLs:</strong> the links you paste are sent to our API to fetch
          public metadata (title, thumbnail, duration, available formats).
        </li>
        <li>
          <strong>Usage data:</strong> aggregated, anonymized statistics such as number of
          conversions, downloads, and which platforms/formats are used.
        </li>
        <li>
          <strong>Technical data:</strong> standard server logs (IP address, browser type,
          timestamps) for security and performance monitoring.
        </li>
      </ul>

      <h2>What We Don&apos;t Do</h2>
      <ul>
        <li>We do not require account registration.</li>
        <li>We do not store the media files you download on our servers.</li>
        <li>We do not sell your personal information to third parties.</li>
      </ul>

      <h2>Cookies &amp; Advertising</h2>
      <p>
        We may use cookies and similar technologies for theme preferences and to display ads
        through Google AdSense or native ad partners. These partners may use cookies to serve
        ads based on your prior visits to this or other websites. You can opt out of
        personalized advertising through your browser or ad settings.
      </p>

      <h2>Data Retention</h2>
      <p>
        Submitted links and generated metadata are processed in memory and are not retained
        beyond what is necessary to fulfill your request.
      </p>

      <h2>Your Rights</h2>
      <p>
        Depending on your jurisdiction, you may have the right to access, correct, or delete
        personal information we hold about you. Contact us using the details on our{" "}
        <a href="/contact" className="underline underline-offset-2">
          Contact page
        </a>{" "}
        to make a request.
      </p>

      <h2>Changes to This Policy</h2>
      <p>
        We may update this Privacy Policy from time to time. Changes will be posted on this
        page with an updated revision date.
      </p>
    </LegalPage>
  );
}
