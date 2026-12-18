import { Button } from "@/components/ui/Button";
import type { Book } from "@/types/book";

interface BookCardProps {
  book: Book;
  onAddCopy?: (book: Book) => void;
  onDelete?: (id: string) => void;
}

export function BookCard({ book, onAddCopy, onDelete }: BookCardProps) {
  return (
    <article className="flex items-center justify-between rounded border bg-white p-4">
      <div>
        <h3 className="font-semibold text-slate-900">{book.title}</h3>
        <p className="text-sm text-slate-600">
          {book.author} · ISBN {book.isbn}
        </p>
        <p className="mt-1 text-xs text-slate-500">
          Available: {book.copiesAvailable} / {book.copiesTotal}
        </p>
      </div>
      <div className="flex items-center gap-2">
        {onAddCopy && (
          <Button variant="secondary" onClick={() => onAddCopy(book)}>
            +1 Copy
          </Button>
        )}
        {onDelete && (
          <Button variant="danger" onClick={() => onDelete(book.id)}>
            Remove
          </Button>
        )}
      </div>
    </article>
  );
}
