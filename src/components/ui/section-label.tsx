import { cn } from "@/lib/utils";

/**
 * Eyebrow: the uppercase mono stamp above sections, footer columns and error pages.
 */
export function SectionLabel({
  as: Tag = "p",
  className,
  children,
}: {
  as?: "p" | "h2" | "h3";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Tag className={cn("label-mono font-medium text-primary", className)}>{children}</Tag>
  );
}
