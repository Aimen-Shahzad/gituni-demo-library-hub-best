import { z } from "zod";
import type { CreateLoanInput } from "@/types/loan";

export const createLoanSchema = z.object({
  bookId: z.string().trim().min(1, "Book ID is required"),
  memberId: z.string().trim().min(1, "Member ID is required"),
});

export function validateCreateLoan(input: unknown): CreateLoanInput {
  return createLoanSchema.parse(input);
}
