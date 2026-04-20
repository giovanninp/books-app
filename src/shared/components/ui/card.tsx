import clsx from "clsx";
import { type PropsWithChildren } from "react";

type CardProps = PropsWithChildren<{
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
}>;

const Card = ({ children, className, ...rest }: CardProps) => {
  return (
    <div className={clsx("bg-card p-3 rounded-xl", className)} {...rest}>
      {children}
    </div>
  );
};

export default Card;
