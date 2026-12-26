import { CalculatorTitle } from "@/components/calculator/CalculatorTitle";
import CommonLayout from "@/components/layout/CommonLayout";

export default function CalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <CommonLayout>
      <CalculatorTitle />
      {children}
    </CommonLayout>
  );
}
