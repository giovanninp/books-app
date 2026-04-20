import { withComposition } from "@/shared/utils/with-composition";
import clsx from "clsx";
import type { CSSProperties, PropsWithChildren } from "react";
import { tv, type VariantProps } from "tailwind-variants";

const buttonStyles = tv({
  base: "flex box-border flex-row rounded-full px-2 py-1 transition-all duration-200 ease-in-out active:scale-95 disabled:active:scale-100 disabled:opacity-40",
  variants: {
    variant: {
      filled: "bg-primary text-primary-foreground active:opacity-90",
      outline: "border border-primary bg-transparent text-primary",
    },
  },
  defaultVariants: {
    variant: "filled",
  },
});

type ButtonProps = PropsWithChildren<{
  className?: string;
  style?: CSSProperties;
  disabled?: boolean;
  onClick?: () => void;
}> &
  VariantProps<typeof buttonStyles>;

const Button = ({ children, className, variant, ...rest }: ButtonProps) => {
  return (
    <button className={buttonStyles({ className, variant })} {...rest}>
      {children}
    </button>
  );
};

type ButtonTextProps = {
  children: string;
  className?: string;
  style?: CSSProperties;
};

const ButtonText = ({ children, className, ...rest }: ButtonTextProps) => {
  return (
    <strong className={clsx("select-none font-semibold", className)} {...rest}>
      {children}
    </strong>
  );
};

export default withComposition(Button, { Text: ButtonText });
