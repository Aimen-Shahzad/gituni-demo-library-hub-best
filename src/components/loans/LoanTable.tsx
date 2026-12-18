"use client";

import { Button } from "@/components/ui/Button";
import { useLoans } from "@/hooks/useLoans";
import { formatDate, isOverdue } from "@/utils/dateUtils";

export function LoanTable() {
  const { loans, loading, error, returnBook } = useLoans();

  if (loading) return <p className="text-sm text-slate-500">Loading loans...</p>;
  if (error) return <p className="text-sm text-red-600">{error}</p>;
  if (loans.length === 0) return <p className="text-sm text-slate-500">No loans recorded yet.</p>;

  return (
    <table className="w-full border-collapse rounded border bg-white text-left text-sm">
      <thead className="border-b bg-slate-50 text-slate-600">
        <tr>
          <th className="px-4 py-2">Book ID</th>
          <th className="px-4 py-2">Member ID</th>
          <th className="px-4 py-2">Due</th>
          <th className="px-4 py-2">Status</th>
          <th className="px-4 py-2">Action</th>
        </tr>
      </thead>
      <tbody className="divide-y">
        {loans.map((loan) => {
          const overdue = isOverdue(loan.dueAt, loan.returnedAt);
          return (
            <tr key={loan.id}>
              <td className="px-4 py-2">{loan.bookId}</td>
              <td className="px-4 py-2">{loan.memberId}</td>
              <td className="px-4 py-2">{formatDate(loan.dueAt)}</td>
              <td className="px-4 py-2">
                {loan.returnedAt ? "Returned" : overdue ? "Overdue" : "Active"}
              </td>
              <td className="px-4 py-2">
                {!loan.returnedAt && (
                  <Button variant="secondary" onClick={() => void returnBook(loan.id)}>
                    Return
                  </Button>
                )}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
