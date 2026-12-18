import { BookForm } from "@/components/books/BookForm";
import { BookList } from "@/components/books/BookList";

export default function BooksPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Books</h1>
      <BookForm />
      <BookList />
    </div>
  );
}
