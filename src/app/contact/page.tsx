import type { Metadata } from "next";
import { Mail, MessageCircle } from "lucide-react";

import { ContactForm } from "@/components/contact/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the MediaConvert team.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Contact Us</h1>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          Questions, feedback, or a DMCA request? Send us a message and we&apos;ll get back to
          you as soon as possible.
        </p>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-[1fr_1.4fr]">
        <div className="space-y-4">
          <div className="glass-card flex items-start gap-3 rounded-2xl p-5">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-brand text-white">
              <Mail className="size-5" />
            </div>
            <div>
              <h3 className="font-semibold">Email Support</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                We typically respond within 1-2 business days.
              </p>
            </div>
          </div>
          <div className="glass-card flex items-start gap-3 rounded-2xl p-5">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-brand text-white">
              <MessageCircle className="size-5" />
            </div>
            <div>
              <h3 className="font-semibold">General Feedback</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Found a bug or have a feature request? Let us know below.
              </p>
            </div>
          </div>
        </div>

        <ContactForm />
      </div>
    </div>
  );
}
