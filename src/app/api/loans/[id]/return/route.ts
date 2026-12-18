import type { NextRequest } from "next/server";
import { loanService } from "@/services/LoanService";
import { handleError, ok } from "@/utils/apiResponse";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function POST(_request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const loan = await loanService.returnBook(id);
    return ok(loan);
  } catch (error) {
    return handleError(error);
  }
}
