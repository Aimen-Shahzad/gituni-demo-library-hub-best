import { z } from "zod";
import type { CreateBookInput, UpdateBookInput } from "@/types/book";

export const createBookSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(200),
  author: z.string().trim().min(1, "Author is required").max(120),
  isbn: z.string().trim().min(10, "ISBN must be at least 10 characters").max(20),
  copiesTotal: z.coerce.number().int().min(1, "At least 1 copy is required").max(500),
});

export const updateBookSchema = z.object({
  title: z.string().trim().min(1).max(200).optional(),
  author: z.string().trim().min(1).max(120).optional(),
  isbn: z.string().trim().min(10).max(20).optional(),
  copiesTotal: z.coerce.number().int().min(1).max(500).optional(),
  copiesAvailable: z.coerce.number().int().min(0).max(500).optional(),
});

export function validateCreateBook(input: unknown): CreateBookInput {
  return createBookSchema.parse(input);
}

export function validateUpdateBook(input: unknown): UpdateBookInput {
  return updateBookSchema.parse(input);
}
