import { Download } from "lucide-react";
import Link from "next/link";

const FOOTER_LINKS: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: "Product",
    links: [
      { href: "/#platforms", label: "Supported Platforms" },
      { href: "/#features", label: "Features" },
      { href: "/#how-it-works", label: "How it works" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy-policy", label: "Privacy Policy" },
      { href: "/terms-of-service", label: "Terms of Service" },
      { href: "/dmca", label: "DMCA Policy" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="space-y-3">
            <Link href="/" className="flex items-center gap-2 font-bold text-lg tracking-tight">
              <span className="flex size-9 items-center justify-center rounded-xl bg-gradient-brand text-white">
                <Download className="size-5" />
              </span>
              <span className="text-gradient">MediaConvert</span>
            </Link>
            <p className="max-w-sm text-sm text-muted-foreground">
              Download and convert videos to MP3 or MP4 from Facebook, Instagram, TikTok and
              YouTube — fast, free, and without registration.
            </p>
          </div>

          {FOOTER_LINKS.map((section) => (
            <div key={section.title} className="space-y-3">
              <h3 className="text-sm font-semibold">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 border-t border-border/60 pt-6">
          <p className="text-xs leading-relaxed text-muted-foreground">
            MediaConvert does not host any copyrighted content. This tool is intended only for
            downloading content that you own, that is in the public domain, or that you have
            explicit permission to download in accordance with the platform&apos;s terms of
            service. Please review our{" "}
            <Link href="/terms-of-service" className="underline underline-offset-2">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link href="/dmca" className="underline underline-offset-2">
              DMCA Policy
            </Link>
            .
          </p>
          <p className="mt-4 text-xs text-muted-foreground">
            © {new Date().getFullYear()} MediaConvert. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
