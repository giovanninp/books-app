import { useRootStoreSelector } from "@/infrastructure/hooks/useRootStoreSelector";
import { useCallback } from "react";
import { useDispatch } from "react-redux";
import { useBooksQuery } from "./use-books-query";
import {
  pageBack,
  pageBackSuccess,
  pageNext,
  pageNextSuccess,
  setError,
} from "../store/books";
import type { Book } from "../types/book";
import { PAGE_SIZE } from "../constants/pagination";

export const useBooksPagination = () => {
  const dispatch = useDispatch();
  const queryBooks = useBooksQuery();
  const search = useRootStoreSelector((state) => state.books.search);
  const total = useRootStoreSelector((state) => state.books.total);
  const index = useRootStoreSelector((state) => state.books.index);
  const isLoading = useRootStoreSelector((state) => state.books.isLoading);

  const totalPages = total / PAGE_SIZE;
  const currentPage = Math.abs(index / PAGE_SIZE);

  const handlePageNext = useCallback(async () => {
    dispatch(pageNext());
    const result = await queryBooks.execute(
      search,
      Math.min(index + PAGE_SIZE, total),
    );

    if (!result.ok || !result.data) {
      dispatch(setError(`${result.error}`));
      return;
    }

    dispatch(
      pageNextSuccess({
        data: result.data.items as Book[],
        total: result.data.totalItems,
      }),
    );
  }, [dispatch, index, queryBooks, search, total]);

  const handlePageBack = useCallback(async () => {
    dispatch(pageBack());
    const result = await queryBooks.execute(search, Math.max(index - 10, 0));

    if (!result.ok || !result.data) {
      dispatch(setError(`${result.error}`));
      return;
    }

    dispatch(
      pageBackSuccess({
        data: result.data.items as Book[],
        total: result.data.totalItems,
      }),
    );
  }, [dispatch, index, queryBooks, search]);

  return {
    isLoading,
    total,
    totalPages,
    currentPage,
    pageNext: handlePageNext,
    pageBack: handlePageBack,
  };
};
