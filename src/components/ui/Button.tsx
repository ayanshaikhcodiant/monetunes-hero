import type { ComponentProps } from "react";

const VARIANTS = {
  primary: "bg-brand text-white hover:bg-brand-press",
  outline: "border border-ink/20 text-ink hover:border-ink/40 hover:bg-surface-raised",
};

const SIZES = {
  sm: "h-9 px-3.5 text-[13px]",
  lg: "h-12 px-7 text-sm",
};

type ButtonProps = ComponentProps<"button"> & {
  variant?: keyof typeof VARIANTS;
  size?: keyof typeof SIZES;
};

export function Button({ variant = "primary", size = "sm", className = "", ...props }: ButtonProps) {
  return (
    <button
      type="button"
      className={`inline-flex shrink-0 items-center justify-center rounded-sm font-semibold whitespace-nowrap transition-colors duration-150 ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...props}
    />
  );
}
