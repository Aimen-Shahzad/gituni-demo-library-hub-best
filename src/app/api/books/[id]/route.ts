import type { NextRequest } from "next/server";
import { bookService } from "@/services/BookService";
import { validateUpdateBook } from "@/services/validators/bookValidator";
import { handleError, noContent, ok } from "@/utils/apiResponse";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(_request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const book = await bookService.getById(id);
    return ok(book);
  } catch (error) {
    return handleError(error);
  }
}

export async function PUT(request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const body = await request.json();
    const input = validateUpdateBook(body);
    const book = await bookService.update(id, input);
    return ok(book);
  } catch (error) {
    return handleError(error);
  }
}

export async function DELETE(_request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    await bookService.remove(id);
    return noContent();
  } catch (error) {
    return handleError(error);
  }
}
