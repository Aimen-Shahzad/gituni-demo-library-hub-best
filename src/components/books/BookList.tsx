"use client";

import { BookCard } from "@/components/books/BookCard";
import { useBooks } from "@/hooks/useBooks";

export function BookList() {
  const { books, loading, error, updateBook, deleteBook } = useBooks();

  if (loading) {
    return <p className="text-sm text-slate-500">Loading books...</p>;
  }

  if (error) {
    return <p className="text-sm text-red-600">{error}</p>;
  }

  if (books.length === 0) {
    return <p className="text-sm text-slate-500">No books in the catalog yet.</p>;
  }

  return (
    <section className="space-y-3">
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          onAddCopy={(target) =>
            void updateBook(target.id, {
              copiesTotal: target.copiesTotal + 1,
              copiesAvailable: target.copiesAvailable + 1,
            })
          }
          onDelete={(id) => void deleteBook(id)}
        />
      ))}
    </section>
  );
}
