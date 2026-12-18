import { LOAN_DAYS, MAX_LOANS_PER_MEMBER } from "@/constants/loanRules";
import { BookRepository, bookRepository } from "@/repositories/BookRepository";
import { LoanRepository, loanRepository } from "@/repositories/LoanRepository";
import {
  MemberRepository,
  memberRepository,
} from "@/repositories/MemberRepository";
import type { CreateLoanInput, Loan } from "@/types/loan";
import { addDays } from "@/utils/dateUtils";
import { ConflictError, NotFoundError } from "@/utils/errors";

export class LoanService {
  constructor(
    private readonly loans: LoanRepository = loanRepository,
    private readonly books: BookRepository = bookRepository,
    private readonly members: MemberRepository = memberRepository,
  ) {}

  async listLoans(): Promise<Loan[]> {
    return this.loans.findAll();
  }

  async borrowBook(input: CreateLoanInput): Promise<Loan> {
    const book = await this.verifyBorrowEligibility(input.bookId, input.memberId);
    const dueAt = addDays(new Date(), LOAN_DAYS);
    const loan = await this.loans.create({ ...input, dueAt });
    await this.books.update(book.id, {
      copiesAvailable: book.copiesAvailable - 1,
    });
    return loan;
  }

  private async verifyBorrowEligibility(bookId: string, memberId: string) {
    const member = await this.members.findById(memberId);
    if (!member) {
      throw new NotFoundError("Member", memberId);
    }

    const openLoans = await this.loans.findOpenByMember(memberId);
    if (openLoans.length >= MAX_LOANS_PER_MEMBER) {
      throw new ConflictError(
        `Member has reached the maximum of ${MAX_LOANS_PER_MEMBER} active loans.`,
      );
    }

    const book = await this.books.findById(bookId);
    if (!book) {
      throw new NotFoundError("Book", bookId);
    }
    if (book.copiesAvailable < 1) {
      throw new ConflictError(`No available copies of "${book.title}".`);
    }
    return book;
  }

  async returnBook(loanId: string): Promise<Loan> {
    const loan = await this.loans.findById(loanId);
    if (!loan) {
      throw new NotFoundError("Loan", loanId);
    }
    if (loan.returnedAt) {
      throw new ConflictError("This loan has already been returned.");
    }

    const updatedLoan = await this.loans.update(loanId, {
      returnedAt: new Date(),
    });
    const book = await this.books.findById(loan.bookId);
    if (book) {
      await this.books.update(book.id, {
        copiesAvailable: book.copiesAvailable + 1,
      });
    }
    return updatedLoan;
  }
}

export const loanService = new LoanService();
