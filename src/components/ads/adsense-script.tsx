import Script from "next/script";

/**
 * Loads the Google AdSense script when NEXT_PUBLIC_ADSENSE_CLIENT_ID is set.
 * Add your publisher ID to .env (see .env.example) to enable it.
 */
export function AdSenseScript() {
  const clientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;

  if (!clientId) return null;

  return (
    <Script
      async
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${clientId}`}
      crossOrigin="anonymous"
      strategy="afterInteractive"
    />
  );
}
