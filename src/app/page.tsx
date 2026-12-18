import { BookList } from "@/components/books/BookList";

export default function HomePage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">Library Catalog</h1>
        <p className="text-sm text-slate-600">
          Browse available titles and manage copies across the library.
        </p>
      </header>
      <BookList />
    </div>
  );
}
