import type { Metadata } from "next";

import { LegalPage } from "@/components/legal/legal-page";

export const metadata: Metadata = {
  title: "DMCA Policy",
  description: "Copyright infringement notice and takedown procedure for MediaConvert.",
};

export default function DmcaPage() {
  return (
    <LegalPage title="DMCA Policy" updatedAt="June 10, 2026">
      <p>
        MediaConvert respects the intellectual property rights of others and expects its
        users to do the same. We do not host, store, or distribute any video, audio, or image
        files. The Service only retrieves publicly available links and converts them at the
        user&apos;s request.
      </p>

      <h2>Repeat Infringer Policy</h2>
      <p>
        Users who repeatedly use the Service to download content in violation of copyright
        law or a platform&apos;s terms of service may be blocked from accessing the Service.
      </p>

      <h2>Filing a DMCA Notice</h2>
      <p>
        If you believe that content accessible through MediaConvert infringes your
        copyright, you may submit a notice containing the following information to our
        designated agent via the{" "}
        <a href="/contact" className="underline underline-offset-2">
          Contact page
        </a>
        :
      </p>
      <ul>
        <li>A physical or electronic signature of the copyright owner or authorized agent.</li>
        <li>Identification of the copyrighted work claimed to have been infringed.</li>
        <li>
          Identification of the material that is claimed to be infringing, including the URL
          or link processed through the Service.
        </li>
        <li>Your contact information (address, telephone number, and email address).</li>
        <li>
          A statement that you have a good faith belief that the disputed use is not
          authorized by the copyright owner, its agent, or the law.
        </li>
        <li>
          A statement, made under penalty of perjury, that the information in the notice is
          accurate and that you are authorized to act on behalf of the copyright owner.
        </li>
      </ul>

      <h2>Counter-Notification</h2>
      <p>
        If you believe your content was removed or access disabled by mistake or
        misidentification, you may submit a counter-notification with comparable information
        through the same contact channel.
      </p>

      <h2>Source Platform Removal</h2>
      <p>
        Because MediaConvert does not host content, the most effective way to remove
        infringing material is to report it directly to the platform where it was originally
        posted (Facebook, Instagram, TikTok, or YouTube).
      </p>
    </LegalPage>
  );
}
