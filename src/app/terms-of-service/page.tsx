import type { Metadata } from "next";

import { LegalPage } from "@/components/legal/legal-page";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms and conditions for using MediaConvert.",
};

export default function TermsOfServicePage() {
  return (
    <LegalPage title="Terms of Service" updatedAt="June 10, 2026">
      <p>
        By accessing or using MediaConvert (&quot;the Service&quot;), you agree to be bound by
        these Terms of Service. If you do not agree, please do not use the Service.
      </p>

      <h2>1. Permitted Use</h2>
      <p>
        MediaConvert is provided as a tool to help you download content that you own, that is
        in the public domain, that is licensed under terms permitting download, or that you
        otherwise have explicit permission to download. You are solely responsible for
        ensuring your use of the Service complies with the terms of service of the source
        platform (Facebook, Instagram, TikTok, YouTube, etc.) and applicable copyright laws.
      </p>

      <h2>2. Prohibited Use</h2>
      <ul>
        <li>Downloading copyrighted content without authorization from the rights holder.</li>
        <li>Using the Service to infringe on intellectual property or privacy rights.</li>
        <li>Attempting to overload, disrupt, or reverse-engineer the Service.</li>
        <li>Using automated tools to scrape or mass-download content via the Service.</li>
      </ul>

      <h2>3. No Warranty</h2>
      <p>
        The Service is provided &quot;as is&quot; without warranties of any kind. We do not
        guarantee that the Service will be uninterrupted, error-free, or that converted files
        will always match the source media exactly.
      </p>

      <h2>4. Limitation of Liability</h2>
      <p>
        To the maximum extent permitted by law, MediaConvert and its operators shall not be
        liable for any indirect, incidental, or consequential damages arising from your use of
        the Service, including any claims related to copyright infringement resulting from
        content you choose to download.
      </p>

      <h2>5. Third-Party Platforms</h2>
      <p>
        MediaConvert is not affiliated with, endorsed by, or sponsored by Facebook, Instagram,
        TikTok, YouTube, or their parent companies. All trademarks belong to their respective
        owners.
      </p>

      <h2>6. Advertising</h2>
      <p>
        The Service may display advertisements, including via Google AdSense and native ad
        networks, to support free access to the tool.
      </p>

      <h2>7. Changes to the Service</h2>
      <p>
        We reserve the right to modify, suspend, or discontinue the Service at any time
        without notice.
      </p>

      <h2>8. Contact</h2>
      <p>
        Questions about these Terms can be sent via our{" "}
        <a href="/contact" className="underline underline-offset-2">
          Contact page
        </a>
        .
      </p>
    </LegalPage>
  );
}
