import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { BooksState } from "../types/books-store";
import { PAGE_SIZE } from "../constants/pagination";

const initialState: BooksState = {
  data: [],
  total: 0,
  index: 0,
  isLoading: false,
  search: "",
  error: undefined,
  selectedIndex: undefined,
};

const booksSlice = createSlice({
  name: "books",
  initialState,
  reducers: {
    search: (state, action: PayloadAction<string>) => {
      state.search = action.payload;
      state.isLoading = true;
      state.error = undefined;
      state.index = 0;
      state.total = 0;
    },
    searchSuccess: (
      state,
      { payload }: PayloadAction<Pick<BooksState, "data" | "total">>,
    ) => {
      state.data = payload.data;
      state.total = payload.total;
      state.isLoading = false;
    },
    setError: (state, { payload }: PayloadAction<BooksState["error"]>) => {
      state.isLoading = false;
      state.error = payload;
      state.data = [];
    },
    pageNext: (state) => {
      state.isLoading = true;
    },
    pageNextSuccess: (
      state,
      { payload }: PayloadAction<Pick<BooksState, "data" | "total">>,
    ) => {
      state.isLoading = false;
      state.data = payload.data;
      state.total = payload.total;
      state.index = Math.min(state.index + PAGE_SIZE, payload.total);
    },
    pageBack: (state) => {
      state.isLoading = true;
    },
    pageBackSuccess: (
      state,
      { payload }: PayloadAction<Pick<BooksState, "data" | "total">>,
    ) => {
      state.isLoading = false;
      state.data = payload.data;
      state.total = payload.total;
      state.index = Math.max(state.index - PAGE_SIZE, 0);
    },
    openBook: (state, { payload }: PayloadAction<{ index: number }>) => {
      state.selectedIndex = payload.index;
    },
    closeBook: (state) => {
      state.selectedIndex = undefined;
    },
  },
});

export const {
  search,
  setError,
  searchSuccess,
  pageBack,
  pageBackSuccess,
  pageNext,
  pageNextSuccess,
  openBook,
  closeBook,
} = booksSlice.actions;

export default booksSlice.reducer;
