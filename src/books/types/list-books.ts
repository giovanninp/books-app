import type { Book } from "./book";

export type ListBooksResult = {
  kind: string;
  totalItems: number;
  items: Book[];
};
