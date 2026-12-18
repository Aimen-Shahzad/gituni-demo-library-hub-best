import { prisma } from "@/db/prisma";
import { BaseRepository } from "@/repositories/BaseRepository";
import type { CreateLoanRecord, Loan, UpdateLoanRecord } from "@/types/loan";

export class LoanRepository extends BaseRepository<
  Loan,
  CreateLoanRecord,
  UpdateLoanRecord
> {
  constructor() {
    super("Loan");
  }

  async findAll(): Promise<Loan[]> {
    return prisma.loan.findMany({ orderBy: { borrowedAt: "desc" } });
  }

  async findById(id: string): Promise<Loan | null> {
    return prisma.loan.findUnique({ where: { id } });
  }

  async findOpenByMember(memberId: string): Promise<Loan[]> {
    return prisma.loan.findMany({
      where: { memberId, returnedAt: null },
      orderBy: { dueAt: "asc" },
    });
  }

  async create(data: CreateLoanRecord): Promise<Loan> {
    return prisma.loan.create({
      data: {
        bookId: data.bookId,
        memberId: data.memberId,
        dueAt: data.dueAt,
      },
    });
  }

  async update(id: string, data: UpdateLoanRecord): Promise<Loan> {
    const existing = await this.findById(id);
    if (!existing) {
      this.notFound(id);
    }
    return prisma.loan.update({ where: { id }, data });
  }

  async delete(id: string): Promise<void> {
    const existing = await this.findById(id);
    if (!existing) {
      this.notFound(id);
    }
    await prisma.loan.delete({ where: { id } });
  }
}

export const loanRepository = new LoanRepository();
