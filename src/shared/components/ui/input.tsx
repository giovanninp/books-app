import {
  useState,
  type ChangeEvent,
  type Dispatch,
  type PropsWithChildren,
  type SetStateAction,
} from "react";
import clsx from "clsx";
import { withComposition } from "@/shared/utils/with-composition";
import { createContext } from "@/shared/utils/create-context";

type InputContextValue = {
  active: boolean;
  setActive: Dispatch<SetStateAction<InputContextValue["active"]>>;
};

type InputProps = PropsWithChildren<{
  className?: string;
  style?: React.CSSProperties;
}>;

const { Provider, useContext } = createContext<InputContextValue>("Input");

const Input = ({ children, className, ...rest }: InputProps) => {
  const [active, setActive] = useState<boolean>(false);

  return (
    <Provider value={{ active, setActive }}>
      <div
        className={clsx(
          "flex box-border bg-input/50 rounded-md px-2 py-1 transition-all duration-200 ease-in-out outline",
          active ? "outline-primary" : "outline-transparent",
          className,
        )}
        {...rest}
      >
        {children}
      </div>
    </Provider>
  );
};

type InputFieldProps = {
  value?: string;
  onChange?: (v: string) => void;
  placeholder?: string;
  className?: string;
  style?: React.CSSProperties;
};

const InputField = ({ className, onChange, ...rest }: InputFieldProps) => {
  const { setActive } = useContext();

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (onChange) onChange(e.target.value);
  };

  const handleFocus = () => {
    setActive(true);
  };

  const handleBlur = () => {
    setActive(false);
  };

  return (
    <input
      type="text"
      onChange={handleChange}
      onFocus={handleFocus}
      onBlur={handleBlur}
      className={clsx(
        "flex flex-1 text-sm border-0 stroke-0 active:border-0 active:stroke-0 outline-0",
        className,
      )}
      {...rest}
    />
  );
};

export default withComposition(Input, { Field: InputField });
