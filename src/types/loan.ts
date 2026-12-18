import type { Book } from "./book";
import type { Member } from "./member";

export interface Loan {
  id: string;
  bookId: string;
  memberId: string;
  borrowedAt: Date;
  dueAt: Date;
  returnedAt: Date | null;
}

export interface LoanWithDetails extends Loan {
  book?: Book;
  member?: Member;
}

export interface CreateLoanInput {
  bookId: string;
  memberId: string;
}

export interface CreateLoanRecord extends CreateLoanInput {
  dueAt: Date;
}

export interface UpdateLoanRecord {
  dueAt?: Date;
  returnedAt?: Date | null;
}
