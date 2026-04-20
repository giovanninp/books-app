import { useSelector } from "react-redux";
import type { RootState } from "../store/root";

export const useRootStoreSelector = <R>(
  ...params: Parameters<typeof useSelector<RootState, R>>
) => {
  return useSelector<RootState, R>(...params);
};
