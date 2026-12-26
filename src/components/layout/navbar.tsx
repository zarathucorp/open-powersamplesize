import Link from "next/link";

export function Navbar() {
  return (
    <header className="flex flex-wrap items-baseline gap-x-4 gap-y-2 border-b border-foreground px-4 py-3 md:px-6">
      <a href="https://openstat.ai/" className="font-bold hover:text-primary-strong">
        openstat
      </a>
      <Link href="/calculator" className="hover:text-primary-strong">
        Open Power Samplesize
      </Link>
    </header>
  );
}
