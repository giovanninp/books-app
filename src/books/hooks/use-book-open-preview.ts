import { useCallback } from "react";
import { useDispatch } from "react-redux";
import { openBook } from "../store/books";

export const useBookOpenPreview = () => {
  const dispatch = useDispatch();

  const open = useCallback(
    (bookIndex: number) => {
      dispatch(openBook({ index: bookIndex }));
    },
    [dispatch],
  );

  return { execute: open };
};
