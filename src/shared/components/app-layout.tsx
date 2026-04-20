import clsx from "clsx";
import type { CSSProperties, PropsWithChildren } from "react";
import { withComposition } from "../utils/with-composition";
import {
  LAYOUT_FOOTER_HEIGHT_IN_PX,
  LAYOUT_HEADER_HEIGHT_IN_PX,
} from "../constants/layout";

type AppLayoutProps = PropsWithChildren<{
  className?: string;
  style?: CSSProperties;
}>;

const AppLayout = ({ children, className, ...rest }: AppLayoutProps) => {
  return (
    <div
      className={clsx(
        "flex relative flex-col flex-1 overflow-hidden",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
};

type AppLayoutHeaderProps = PropsWithChildren<{
  className?: string;
  style?: CSSProperties;
}>;

const AppLayoutHeader = ({
  children,
  className,
  ...rest
}: AppLayoutHeaderProps) => {
  return (
    <div
      className={
        "absolute z-10 top-0 left-0 right-0 flex flex-row bg-card/60 drop-shadow-2xl justify-center backdrop-blur-2xl"
      }
      style={{ height: LAYOUT_HEADER_HEIGHT_IN_PX }}
    >
      <div
        className={clsx(
          "flex flex-1 p-3 gap-3 flex-row items-center",
          className,
        )}
        {...rest}
      >
        <strong>Books</strong>
        {children}
      </div>
    </div>
  );
};

type AppLayoutBodyProps = PropsWithChildren<{
  className?: string;
  style?: CSSProperties;
}>;

const AppLayoutBody = ({
  children,
  className,
  ...rest
}: AppLayoutBodyProps) => {
  return (
    <div
      className={
        "absolute inset-0 flex flex-1 flex-row overflow-hidden justify-center"
      }
    >
      <div
        className={clsx("flex flex-1 flex-col overflow-hidden", className)}
        {...rest}
      >
        {children}
      </div>
    </div>
  );
};

type AppLayoutFooterProps = PropsWithChildren<{
  className?: string;
  style?: CSSProperties;
}>;

const AppLayoutFooter = ({
  children,
  className,
  ...rest
}: AppLayoutFooterProps) => {
  return (
    <div
      className="absolute left-0 bottom-0 right-0 bg-card/60 drop-shadow-2xl flex flex-row p-3 backdrop-blur-2xl"
      style={{ height: LAYOUT_FOOTER_HEIGHT_IN_PX }}
    >
      <div className={clsx("flex flex-1", className)} {...rest}>
        {children}
      </div>
    </div>
  );
};

export default withComposition(AppLayout, {
  Header: AppLayoutHeader,
  Body: AppLayoutBody,
  Footer: AppLayoutFooter,
});
