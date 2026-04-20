import type { PropsWithChildren } from "react";
import { Provider } from "react-redux";
import { store } from "../store/root";

const RootStoreProvider = ({ children }: PropsWithChildren) => {
  return <Provider store={store}>{children}</Provider>;
};

export { RootStoreProvider };
