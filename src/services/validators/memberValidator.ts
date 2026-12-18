import { z } from "zod";
import type { CreateMemberInput } from "@/types/member";

export const createMemberSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(120),
  email: z.string().trim().email("A valid email address is required"),
});

export function validateCreateMember(input: unknown): CreateMemberInput {
  return createMemberSchema.parse(input);
}
