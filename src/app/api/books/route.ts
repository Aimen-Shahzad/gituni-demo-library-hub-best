import type { NextRequest } from "next/server";
import { bookService } from "@/services/BookService";
import { validateCreateBook } from "@/services/validators/bookValidator";
import { created, handleError, ok } from "@/utils/apiResponse";

export async function GET(request: NextRequest) {
  try {
    const onlyAvailable = request.nextUrl.searchParams.get("available") === "true";
    const books = await bookService.list(onlyAvailable);
    return ok(books);
  } catch (error) {
    return handleError(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const input = validateCreateBook(body);
    const book = await bookService.add(input);
    return created(book);
  } catch (error) {
    return handleError(error);
  }
}
