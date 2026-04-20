import clsx from "clsx";
import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useState,
  type CSSProperties,
  type PropsWithChildren,
} from "react";
import { createPortal } from "react-dom";
import { withComposition } from "../utils/with-composition";
import { createContext } from "../utils/create-context";

const modalElement = document.getElementById("modal");

type ModalContextValue = {
  add: (id: string) => void;
  remove: (id: string) => void;
};

const { Provider, useContext } = createContext<ModalContextValue>("Modal");

type ModalProps = PropsWithChildren<{
  className?: string;
  style?: CSSProperties;
}>;

const Modal = ({ children, className }: ModalProps) => {
  const [pool, setPool] = useState<string[]>([]);

  const add = useCallback((id: string) => {
    setPool((p) => (!p.includes(id) ? [id, ...p] : p));
  }, []);

  const remove = useCallback((id: string) => {
    setPool((p) => p.filter((i) => i !== id));
  }, []);

  const value = useMemo<ModalContextValue>(
    () => ({ add, remove }),
    [add, remove],
  );

  return createPortal(
    <Provider value={value}>
      <div
        className={clsx(
          "absolute z-50 bg-black/50 inset-0 animate-fade-in flex flex-col",
          className,
        )}
        style={{ display: pool.length > 0 ? "flex" : "none" }}
      >
        {children}
      </div>
    </Provider>,
    modalElement!,
  );
};

type ModalContentProps = PropsWithChildren<{
  className?: string;
  style?: CSSProperties;
}>;

const ModalContentProps = ({ children, className, ...rest }: ModalProps) => {
  const { add, remove } = useContext();
  const id = useId();

  useEffect(() => {
    add(id);
    return () => {
      remove(id);
    };
  }, [id, add, remove]);

  return (
    <div className={clsx("flex flex-1 ", className)} {...rest}>
      {children}
    </div>
  );
};

export default withComposition(Modal, { Content: ModalContentProps });
