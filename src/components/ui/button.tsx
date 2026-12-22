import { LoaderCircle } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Exported so links can look like buttons: <Link className={buttonVariants({...})}>.
 * That keeps navigation as real <a> elements instead of <button onClick={router.push}>.
 *
 * 6px radius, the large size (calls to action) is a pill; the outline variant is a white,
 * slightly raised surface. State changes are color-only.
 */
export const buttonVariants = cva(
  [
    "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap select-none",
    "transition-colors duration-fast ease-standard",
    "disabled:pointer-events-none disabled:text-disabled aria-disabled:pointer-events-none aria-disabled:text-disabled",
    "[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        primary:
          "bg-btn-primary text-btn-primary-text hover:bg-btn-primary-hover active:bg-btn-primary-hover disabled:bg-btn-secondary aria-disabled:bg-btn-secondary",
        secondary:
          "bg-btn-secondary text-primary hover:bg-btn-secondary-hover active:bg-btn-secondary-pressed",
        outline:
          "border border-outline bg-card text-secondary shadow-raised hover:border-outline-hover hover:text-primary active:border-outline-pressed",
        ghost:
          "text-secondary hover:bg-overlay-subtle hover:text-primary active:bg-overlay-pressed",
      },
      size: {
        sm: "h-8 rounded-control px-2.5 text-body-md",
        md: "h-9 rounded-control px-3 text-body-md",
        lg: "h-10 rounded-full px-5 text-body-md",
        icon: "size-9 rounded-control",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    /** Shows a spinner and blocks interaction. The label stays so the width doesn't jump. */
    loading?: boolean;
  };

export function Button({
  className,
  variant,
  size,
  loading = false,
  disabled,
  type = "button",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && <LoaderCircle className="animate-spin" aria-hidden="true" />}
      {children}
    </button>
  );
}
