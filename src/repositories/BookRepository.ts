import { prisma } from "@/db/prisma";
import { BaseRepository } from "@/repositories/BaseRepository";
import type { Book, CreateBookInput, UpdateBookInput } from "@/types/book";

export class BookRepository extends BaseRepository<
  Book,
  CreateBookInput,
  UpdateBookInput
> {
  constructor() {
    super("Book");
  }

  async findAll(): Promise<Book[]> {
    return prisma.book.findMany({ orderBy: { title: "asc" } });
  }

  async findById(id: string): Promise<Book | null> {
    return prisma.book.findUnique({ where: { id } });
  }

  async findAvailable(): Promise<Book[]> {
    return prisma.book.findMany({
      where: { copiesAvailable: { gt: 0 } },
      orderBy: { title: "asc" },
    });
  }

  async create(data: CreateBookInput): Promise<Book> {
    return prisma.book.create({
      data: {
        title: data.title,
        author: data.author,
        isbn: data.isbn,
        copiesTotal: data.copiesTotal,
        copiesAvailable: data.copiesTotal,
      },
    });
  }

  async update(id: string, data: UpdateBookInput): Promise<Book> {
    const existing = await this.findById(id);
    if (!existing) {
      this.notFound(id);
    }
    return prisma.book.update({ where: { id }, data });
  }

  async delete(id: string): Promise<void> {
    const existing = await this.findById(id);
    if (!existing) {
      this.notFound(id);
    }
    await prisma.book.delete({ where: { id } });
  }
}

export const bookRepository = new BookRepository();
