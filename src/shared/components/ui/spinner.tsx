import { tv, type VariantProps } from "tailwind-variants";

const spinnerStyle = tv({
  base: "animate-spin text-primary",
  variants: {
    size: {
      sm: "h-4 w-4 stroke-[3px]",
      md: "h-8 w-8 stroke-[2px]",
      lg: "h-12 w-12 stroke-[2px]",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

type SpinnerProps = {
  className?: string;
} & VariantProps<typeof spinnerStyle>;

const Spinner = ({ className, size = "md" }: SpinnerProps) => {
  return (
    <svg
      className={spinnerStyle({ size, className })}
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  );
};

export default Spinner;
