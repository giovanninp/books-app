import { configureStore } from "@reduxjs/toolkit";
import books from "@/books/store/books";

export const store = configureStore({
  reducer: {
    books,
  },
});

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;
