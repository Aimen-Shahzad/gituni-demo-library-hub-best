"use client";

import { useCallback, useEffect, useState } from "react";
import type { CreateMemberInput, Member } from "@/types/member";

interface ApiEnvelope<T> {
  data: T;
}

async function fetchMembers(): Promise<Member[]> {
  const res = await fetch("/api/members");
  if (!res.ok) throw new Error("Failed to load members.");
  return ((await res.json()) as ApiEnvelope<Member[]>).data;
}

async function postMember(input: CreateMemberInput): Promise<Member> {
  const res = await fetch("/api/members", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!res.ok) throw new Error("Failed to register member.");
  return ((await res.json()) as ApiEnvelope<Member>).data;
}

export function useMembers() {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setMembers(await fetchMembers());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load members.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  const registerMember = useCallback(async (input: CreateMemberInput) => {
    const created = await postMember(input);
    setMembers((prev) => [created, ...prev]);
    return created;
  }, []);

  return { members, loading, error, reload, registerMember };
}
