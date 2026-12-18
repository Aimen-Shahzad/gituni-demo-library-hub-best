"use client";

import type { FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { useMembers } from "@/hooks/useMembers";

export function MemberForm() {
  const { registerMember } = useMembers();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    await registerMember({
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
    });
    form.reset();
  }

  return (
    <form onSubmit={(e) => void handleSubmit(e)} className="space-y-3 rounded border bg-white p-4">
      <h2 className="text-base font-semibold text-slate-900">Register Member</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        <input name="name" required placeholder="Full name" className="rounded border px-3 py-1.5 text-sm" />
        <input name="email" type="email" required placeholder="Email" className="rounded border px-3 py-1.5 text-sm" />
      </div>
      <Button type="submit">Register</Button>
    </form>
  );
}
