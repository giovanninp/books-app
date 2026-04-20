import { createContext as baseCreateContext, use } from "react";

export const createContext = <T>(name: string, initialValue?: T) => {
  const Context = baseCreateContext<T>(initialValue as T);

  Context.displayName = name;

  const useContext = (): T => {
    const value = use(Context);

    if (value === undefined)
      throw new Error(
        `[${Context.displayName}]: The context value can be used only inside the context scope.`,
      );

    return value;
  };

  return {
    Provider: Context.Provider,
    useContext,
  } as const;
};
