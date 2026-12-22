import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * A white surface edged by hairline rings over a soft shadow (surface-card in globals.css).
 * Lists use the same utility directly, tables its flat twin (surface-flat).
 */
const cardVariants = cva("surface-card", {
  variants: {
    padding: { none: "", sm: "p-4", md: "p-6", lg: "p-8" },
    /** Highlights on hover. Use for cards that are (or contain) a link. */
    interactive: {
      true: "transition-colors duration-fast ease-standard hover:bg-overlay-hover active:bg-overlay-pressed",
      false: "",
    },
  },
  defaultVariants: { padding: "md", interactive: false },
});

export type CardProps = React.ComponentProps<"div"> & VariantProps<typeof cardVariants>;

export function Card({ className, padding, interactive, ...props }: CardProps) {
  return (
    <div className={cn(cardVariants({ padding, interactive }), className)} {...props} />
  );
}
