import { debounce } from "@/shared/utils/debounce";
import { useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { search, searchSuccess, setError } from "../store/books";
import { useBooksQuery } from "./use-books-query";
import type { Book } from "../types/book";

export const useBooksSearch = () => {
  const [inputValue, setInputValue] = useState<string>("");
  const queryBooks = useBooksQuery();

  const dispatch = useDispatch();

  const debounced = useRef(
    debounce(async (value: string) => {
      dispatch(search(value));
      const result = await queryBooks.execute(value);

      if (result.ok && result.data?.items) {
        dispatch(
          searchSuccess({
            data: result.data?.items as Book[],
            total: result.data.totalItems,
          }),
        );
      } else {
        dispatch(setError(`${result.error}`));
      }
    }, 500),
  );

  const handleChangeText = (v: string) => {
    setInputValue(v);
    debounced.current(v);
  };

  return { inputValue, setInputValue: handleChangeText };
};
