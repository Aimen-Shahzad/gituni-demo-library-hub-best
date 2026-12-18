import { BorrowForm } from "@/components/loans/BorrowForm";
import { LoanTable } from "@/components/loans/LoanTable";

export default function LoansPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Loans</h1>
      <BorrowForm />
      <LoanTable />
    </div>
  );
}
