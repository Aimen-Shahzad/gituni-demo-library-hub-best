"use client";

import { useMembers } from "@/hooks/useMembers";

export function MemberList() {
  const { members, loading, error } = useMembers();

  if (loading) {
    return <p className="text-sm text-slate-500">Loading members...</p>;
  }

  if (error) {
    return <p className="text-sm text-red-600">{error}</p>;
  }

  if (members.length === 0) {
    return <p className="text-sm text-slate-500">No registered members yet.</p>;
  }

  return (
    <ul className="divide-y rounded border bg-white">
      {members.map((member) => (
        <li key={member.id} className="flex items-center justify-between px-4 py-3">
          <div>
            <p className="font-medium text-slate-900">{member.name}</p>
            <p className="text-sm text-slate-500">{member.email}</p>
          </div>
          <span className="text-xs text-slate-400">{member.id}</span>
        </li>
      ))}
    </ul>
  );
}
