import { entryMetadata } from "@/lib/metadata";

export const metadata = entryMetadata;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
