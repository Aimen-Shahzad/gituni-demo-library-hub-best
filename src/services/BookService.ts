import { BookRepository, bookRepository } from "@/repositories/BookRepository";
import type { Book, CreateBookInput, UpdateBookInput } from "@/types/book";
import type { IRepository } from "@/types/repository";
import { NotFoundError, ValidationError } from "@/utils/errors";

export class BookService {
  constructor(
    private readonly repo: IRepository<Book, CreateBookInput, UpdateBookInput> &
      Pick<BookRepository, "findAvailable"> = bookRepository,
  ) {}

  async list(onlyAvailable = false): Promise<Book[]> {
    return onlyAvailable ? this.repo.findAvailable() : this.repo.findAll();
  }

  async getById(id: string): Promise<Book> {
    const book = await this.repo.findById(id);
    if (!book) {
      throw new NotFoundError("Book", id);
    }
    return book;
  }

  async add(input: CreateBookInput): Promise<Book> {
    if (input.copiesTotal < 1) {
      throw new ValidationError("A book must have at least one copy.");
    }
    return this.repo.create(input);
  }

  async update(id: string, input: UpdateBookInput): Promise<Book> {
    return this.repo.update(id, input);
  }

  async remove(id: string): Promise<void> {
    await this.repo.delete(id);
  }
}

export const bookService = new BookService();
