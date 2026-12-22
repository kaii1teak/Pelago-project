"use client";

import { useEnters } from "@/hooks/use-enters";
import { cn } from "@/lib/utils";

/**
 * Content that replaces a skeleton eases in instead of popping, and does nothing when it is
 * hydrating server HTML (see useEnters). The skeleton has the same size as the content, so
 * nothing moves while it fades.
 */
export function FadeIn({ className, ...props }: React.ComponentProps<"div">) {
  const enters = useEnters();
  return <div className={cn(enters && "animate-fade-in", className)} {...props} />;
}
