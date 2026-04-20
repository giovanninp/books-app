import clsx from "clsx";
import type { PropsWithChildren } from "react";
import { withComposition } from "../utils/with-composition";
import Button from "./ui/button";

type PaginationFooterProps = PropsWithChildren<{
  total: number;
  className?: string;
}>;

const PaginationFooter = ({
  total,
  className,
  children,
}: PaginationFooterProps) => {
  return (
    <div
      className={clsx(
        "flex flex-1 flex-row justify-between items-center text-sm",
        className,
      )}
    >
      <strong className="flex flex-row gap-1 text-sm">total: {total}</strong>
      {children}
    </div>
  );
};

type PaginationFooterPagesProps = PropsWithChildren<{
  totalPages: number;
  currentPage: number;
  isLoading?: boolean;
  onPrev: () => void;
  onNext: () => void;
}>;

const PaginationFooterPages = ({
  currentPage,
  totalPages,
  isLoading,
  onPrev,
  onNext,
}: PaginationFooterPagesProps) => {
  return (
    <div className="flex flex-row gap-1 items-center">
      <Button onClick={onPrev} variant="outline" disabled={currentPage <= 1 || isLoading}>
        <Button.Text>{"Previous"}</Button.Text>
      </Button>
      <strong className="flex-1">
        {currentPage}/{totalPages}
      </strong>
      <Button
        onClick={onNext}
        variant="outline"
        disabled={currentPage >= totalPages || isLoading}
      >
        <Button.Text>{"Next"}</Button.Text>
      </Button>
    </div>
  );
};

export default withComposition(PaginationFooter, {
  Pages: PaginationFooterPages,
});
