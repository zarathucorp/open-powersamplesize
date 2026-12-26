import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import type { Metadata } from "next";
import "@fontsource-variable/ibm-plex-sans/wght.css";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "Open PowerSampleSize",
  description: "An open-source power and sample size calculator.",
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
