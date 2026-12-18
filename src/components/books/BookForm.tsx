"use client";

import type { FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { useBooks } from "@/hooks/useBooks";

export function BookForm() {
  const { addBook } = useBooks();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    await addBook({
      title: String(data.get("title") ?? ""),
      author: String(data.get("author") ?? ""),
      isbn: String(data.get("isbn") ?? ""),
      copiesTotal: Number(data.get("copiesTotal") ?? 1),
    });
    form.reset();
  }

  return (
    <form onSubmit={(e) => void handleSubmit(e)} className="space-y-3 rounded border bg-white p-4">
      <h2 className="text-base font-semibold text-slate-900">Add a Book</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        <input name="title" required placeholder="Title" className="rounded border px-3 py-1.5 text-sm" />
        <input name="author" required placeholder="Author" className="rounded border px-3 py-1.5 text-sm" />
        <input name="isbn" required placeholder="ISBN" className="rounded border px-3 py-1.5 text-sm" />
        <input
          name="copiesTotal"
          type="number"
          min={1}
          defaultValue={1}
          required
          className="rounded border px-3 py-1.5 text-sm"
        />
      </div>
      <Button type="submit">Add Book</Button>
    </form>
  );
}
