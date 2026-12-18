"use client";

import type { FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { useBooks } from "@/hooks/useBooks";
import { useLoans } from "@/hooks/useLoans";
import { useMembers } from "@/hooks/useMembers";

export function BorrowForm() {
  const { borrowBook } = useLoans();
  const { books } = useBooks();
  const { members } = useMembers();
  const availableBooks = books.filter((book) => book.copiesAvailable > 0);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    await borrowBook({
      bookId: String(data.get("bookId") ?? ""),
      memberId: String(data.get("memberId") ?? ""),
    });
    form.reset();
  }

  return (
    <form onSubmit={(e) => void handleSubmit(e)} className="space-y-3 rounded border bg-white p-4">
      <h2 className="text-base font-semibold text-slate-900">Borrow a Book</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        <select name="bookId" required className="rounded border px-3 py-1.5 text-sm">
          <option value="">Select a book</option>
          {availableBooks.map((book) => (
            <option key={book.id} value={book.id}>
              {book.title} ({book.copiesAvailable} left)
            </option>
          ))}
        </select>
        <select name="memberId" required className="rounded border px-3 py-1.5 text-sm">
          <option value="">Select a member</option>
          {members.map((member) => (
            <option key={member.id} value={member.id}>
              {member.name}
            </option>
          ))}
        </select>
      </div>
      <Button type="submit">Borrow</Button>
    </form>
  );
}
