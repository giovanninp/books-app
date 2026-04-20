import { GOOGLE_BOOKS_API_TOKEN } from "@/infrastructure/constants/environments";
import { httpClient } from "@/infrastructure/services/http";
import { useCallback } from "react";
import type { ListBooksResult } from "../types/list-books";
import { PAGE_SIZE } from "../constants/pagination";

export const useBooksQuery = () => {
  const execute = useCallback(async (name: string, index: number = 0) => {
    try {
      const result = await httpClient.get(
        `https://www.googleapis.com/books/v1/volumes`,
        {
          params: {
            q: name,
            key: GOOGLE_BOOKS_API_TOKEN,
            startIndex: index,
            maxResults: PAGE_SIZE,
          },
        },
      );
      const data = (await result.json()) as ListBooksResult;
      // const data = requestMock;
      return { data, ok: true };
    } catch (error) {
      return { error, ok: false };
    }
  }, []);

  return { execute };
};
