import { useRootStoreSelector } from "@/infrastructure/hooks/useRootStoreSelector";

export const useBooksList = () => {
  const data = useRootStoreSelector((state) => state.books.data);
  const isLoading = useRootStoreSelector((state) => state.books.isLoading);

  return { data, isLoading };
};
