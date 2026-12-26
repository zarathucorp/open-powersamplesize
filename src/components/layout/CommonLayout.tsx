"use client";

import { useLang } from "@/components/lang-provider";
import { NavSelect, Sidebar } from "@/components/layout/sidebar";

export default function CommonLayout({ children }: { children: React.ReactNode }) {
  const { t } = useLang();

  return (
    <div className="grid flex-1 grid-cols-[minmax(0,1fr)] content-start lg:grid-cols-[17.5rem_minmax(0,1fr)] lg:content-stretch">
      <nav aria-label={t("Menu")} className="border-b px-4 py-3 lg:border-r lg:border-b-0 lg:px-0 lg:py-6">
        <div className="lg:hidden">
          <NavSelect />
        </div>
        <div className="hidden lg:block">
          <Sidebar />
        </div>
      </nav>
      <div className="@container max-w-[100rem] min-w-0 p-4 lg:p-6">{children}</div>
    </div>
  );
}
