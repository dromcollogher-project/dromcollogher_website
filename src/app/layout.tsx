import type { Metadata } from "next";
import "./globals.css";
import { getColourScheme } from "@/lib/stories";

const description =
  "Meaningful work, practical training and stronger communities across Dromcollogher, Broadford and the surrounding area.";

export const metadata: Metadata = {
  metadataBase: new URL("https://dromcollogher.vercel.app"),
  title: {
    default: "Dromcollogher Broadford Community Employment Scheme",
    template: "%s | Dromcollogher CE Scheme",
  },
  description,
  applicationName: "Dromcollogher Broadford CE Scheme",
  openGraph: {
    type: "website",
    locale: "en_IE",
    siteName: "Dromcollogher Broadford CE Scheme",
    title: "Dromcollogher Broadford Community Employment Scheme",
    description,
  },
  robots: { index: true, follow: true },
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const colourScheme = await getColourScheme();
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Dromcollogher Broadford Community Employment Scheme",
    description,
    email: "tedbradley@drombroadces.com",
    telephone: "+353874308072",
    areaServed: ["Dromcollogher", "Broadford", "Ashford and Raheenagh", "West Limerick and North Cork"],
  };

  return (
    <html lang="en-IE" data-theme={colourScheme} suppressHydrationWarning>
      <body className="min-h-screen font-sans antialiased">
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      </body>
    </html>
  );
}
