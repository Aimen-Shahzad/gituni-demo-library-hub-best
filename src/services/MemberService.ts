import {
  MemberRepository,
  memberRepository,
} from "@/repositories/MemberRepository";
import type { CreateMemberInput, Member } from "@/types/member";
import { ConflictError } from "@/utils/errors";

export class MemberService {
  constructor(private readonly repo: MemberRepository = memberRepository) {}

  async list(): Promise<Member[]> {
    return this.repo.findAll();
  }

  async register(input: CreateMemberInput): Promise<Member> {
    const existing = await this.repo.findByEmail(input.email);
    if (existing) {
      throw new ConflictError(`Member with email "${input.email}" already exists.`);
    }
    return this.repo.create(input);
  }
}

export const memberService = new MemberService();
