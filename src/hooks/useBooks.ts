"use client";

import { useCallback, useEffect, useState } from "react";
import type { Book, CreateBookInput, UpdateBookInput } from "@/types/book";

interface ApiEnvelope<T> {
  data: T;
}

async function fetchBooks(): Promise<Book[]> {
  const res = await fetch("/api/books");
  if (!res.ok) throw new Error("Failed to load books.");
  return ((await res.json()) as ApiEnvelope<Book[]>).data;
}

async function postBook(input: CreateBookInput): Promise<Book> {
  const res = await fetch("/api/books", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!res.ok) throw new Error("Failed to add book.");
  return ((await res.json()) as ApiEnvelope<Book>).data;
}

async function putBook(id: string, input: UpdateBookInput): Promise<Book> {
  const res = await fetch(`/api/books/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!res.ok) throw new Error("Failed to update book.");
  return ((await res.json()) as ApiEnvelope<Book>).data;
}

async function removeBook(id: string): Promise<void> {
  const res = await fetch(`/api/books/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete book.");
}

export function useBooks() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setBooks(await fetchBooks());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load books.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  const addBook = useCallback(async (input: CreateBookInput) => {
    const created = await postBook(input);
    setBooks((prev) => [...prev, created]);
    return created;
  }, []);

  const updateBook = useCallback(async (id: string, input: UpdateBookInput) => {
    const updated = await putBook(id, input);
    setBooks((prev) => prev.map((item) => (item.id === id ? updated : item)));
    return updated;
  }, []);

  const deleteBook = useCallback(async (id: string) => {
    await removeBook(id);
    setBooks((prev) => prev.filter((item) => item.id !== id));
  }, []);

  return { books, loading, error, reload, addBook, updateBook, deleteBook };
}
