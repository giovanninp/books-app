import type { Book } from "./book";

export type BooksState = {
  isLoading: boolean;
  data: Book[];
  total: number;
  index: number;
  search: string;
  error: Error | string | undefined;
  selectedIndex?: number;
};
