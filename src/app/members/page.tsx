import { MemberForm } from "@/components/members/MemberForm";
import { MemberList } from "@/components/members/MemberList";

export default function MembersPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Members</h1>
      <MemberForm />
      <MemberList />
    </div>
  );
}
