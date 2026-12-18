import type { NextRequest } from "next/server";
import { loanService } from "@/services/LoanService";
import { validateCreateLoan } from "@/services/validators/loanValidator";
import { created, handleError, ok } from "@/utils/apiResponse";

export async function GET() {
  try {
    const loans = await loanService.listLoans();
    return ok(loans);
  } catch (error) {
    return handleError(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const input = validateCreateLoan(body);
    const loan = await loanService.borrowBook(input);
    return created(loan);
  } catch (error) {
    return handleError(error);
  }
}
