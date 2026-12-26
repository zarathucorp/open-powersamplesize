import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import type { Metadata } from "next";
import "@fontsource-variable/ibm-plex-sans/wght.css";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "Open PowerSampleSize",
  description: "An open-source power and sample size calculator.",
  openGraph: {
    type: "website",
    siteName: "openstat",
    locale: "en_US",
    images: [
      {
        url: "https://power-samplesize.tools.zarathu.com/og.png",
        width: 1200,
        height: 630,
        alt: "Open PowerSampleSize",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <GoogleAnalytics />
      <body>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex flex-1 flex-col">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
