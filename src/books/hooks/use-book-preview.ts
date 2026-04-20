import { useCallback } from "react";
import { useDispatch } from "react-redux";
import { closeBook } from "../store/books";
import { useRootStoreSelector } from "@/infrastructure/hooks/useRootStoreSelector";

export const useBookPreview = () => {
  const dispatch = useDispatch();

  const selected = useRootStoreSelector((state) =>
    state.books.selectedIndex !== undefined
      ? state.books.data[state.books.selectedIndex]
      : undefined,
  );

  const close = useCallback(() => {
    dispatch(closeBook());
  }, [dispatch]);

  return { open, close, selected };
};
