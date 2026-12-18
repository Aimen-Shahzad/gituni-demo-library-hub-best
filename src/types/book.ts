export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  copiesTotal: number;
  copiesAvailable: number;
}

export interface CreateBookInput {
  title: string;
  author: string;
  isbn: string;
  copiesTotal: number;
}

export interface UpdateBookInput {
  title?: string;
  author?: string;
  isbn?: string;
  copiesTotal?: number;
  copiesAvailable?: number;
}
