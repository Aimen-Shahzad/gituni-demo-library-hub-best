"use client";

import { useCallback, useEffect, useState } from "react";
import type { CreateLoanInput, Loan } from "@/types/loan";

interface ApiEnvelope<T> {
  data: T;
}

async function fetchLoans(): Promise<Loan[]> {
  const res = await fetch("/api/loans");
  if (!res.ok) throw new Error("Failed to load loans.");
  return ((await res.json()) as ApiEnvelope<Loan[]>).data;
}

async function postLoan(input: CreateLoanInput): Promise<Loan> {
  const res = await fetch("/api/loans", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!res.ok) throw new Error("Failed to borrow book.");
  return ((await res.json()) as ApiEnvelope<Loan>).data;
}

async function postReturnLoan(id: string): Promise<Loan> {
  const res = await fetch(`/api/loans/${id}/return`, { method: "POST" });
  if (!res.ok) throw new Error("Failed to return book.");
  return ((await res.json()) as ApiEnvelope<Loan>).data;
}

export function useLoans() {
  const [loans, setLoans] = useState<Loan[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setLoans(await fetchLoans());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load loans.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  const borrowBook = useCallback(async (input: CreateLoanInput) => {
    const created = await postLoan(input);
    setLoans((prev) => [created, ...prev]);
    return created;
  }, []);

  const returnBook = useCallback(async (id: string) => {
    const returned = await postReturnLoan(id);
    setLoans((prev) => prev.map((item) => (item.id === id ? returned : item)));
    return returned;
  }, []);

  return { loans, loading, error, reload, borrowBook, returnBook };
}
