import type { ReactNode } from "react";

type BadgeVariant = "brand" | "accent" | "success" | "warning" | "danger" | "neutral";

const VARIANT_STYLES: Record<BadgeVariant, string> = {
  brand:
    "bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] border-[var(--border-strong)]",
  accent:
    "bg-[var(--brand-accent-soft)] text-[var(--brand-accent)] border-[var(--brand-accent)]/30",
  success:
    "bg-[var(--status-success-bg)] text-[var(--status-success-fg)] border-[var(--status-success-fg)]/25",
  warning:
    "bg-[var(--status-warning-bg)] text-[var(--status-warning-fg)] border-[var(--status-warning-fg)]/25",
  danger:
    "bg-[var(--status-danger-bg)] text-[var(--status-danger-fg)] border-[var(--status-danger-fg)]/25",
  neutral:
    "bg-[var(--status-neutral-bg)] text-[var(--status-neutral-fg)] border-[var(--border-subtle)]",
};

export function Badge({
  children,
  variant = "neutral",
  className = "",
}: {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium leading-5 ${VARIANT_STYLES[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
