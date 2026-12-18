import type { NextRequest } from "next/server";
import { memberService } from "@/services/MemberService";
import { validateCreateMember } from "@/services/validators/memberValidator";
import { created, handleError, ok } from "@/utils/apiResponse";

export async function GET() {
  try {
    const members = await memberService.list();
    return ok(members);
  } catch (error) {
    return handleError(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const input = validateCreateMember(body);
    const member = await memberService.register(input);
    return created(member);
  } catch (error) {
    return handleError(error);
  }
}
