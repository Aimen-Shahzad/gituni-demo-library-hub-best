import { prisma } from "@/db/prisma";
import { BaseRepository } from "@/repositories/BaseRepository";
import type { CreateMemberInput, Member } from "@/types/member";

export class MemberRepository extends BaseRepository<
  Member,
  CreateMemberInput,
  Partial<CreateMemberInput>
> {
  constructor() {
    super("Member");
  }

  async findAll(): Promise<Member[]> {
    return prisma.member.findMany({ orderBy: { joinedAt: "desc" } });
  }

  async findById(id: string): Promise<Member | null> {
    return prisma.member.findUnique({ where: { id } });
  }

  async findByEmail(email: string): Promise<Member | null> {
    return prisma.member.findUnique({ where: { email } });
  }

  async create(data: CreateMemberInput): Promise<Member> {
    return prisma.member.create({ data });
  }

  async update(id: string, data: Partial<CreateMemberInput>): Promise<Member> {
    const existing = await this.findById(id);
    if (!existing) {
      this.notFound(id);
    }
    return prisma.member.update({ where: { id }, data });
  }

  async delete(id: string): Promise<void> {
    const existing = await this.findById(id);
    if (!existing) {
      this.notFound(id);
    }
    await prisma.member.delete({ where: { id } });
  }
}

export const memberRepository = new MemberRepository();
