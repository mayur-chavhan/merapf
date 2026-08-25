import type { LucideIcon } from "lucide-react";

/**
 * Two-layer ("duotone") icon treatment — the signature icon style for
 * interior/signature elements per the Guided Journey direction
 * (.scratch/010, docs/adr/002), distinct from UX4G's flat Outlined icon
 * font used in structural nav/shell components.
 */
export function DuotoneIcon({ icon: Icon, className }: { icon: LucideIcon; className?: string }) {
  return (
    <span className={`relative flex h-6 w-6 items-center justify-center ${className ?? ""}`}>
      <Icon className="absolute h-6 w-6 text-primary/25" strokeWidth={2} />
      <Icon className="relative h-[18px] w-[18px] text-primary" strokeWidth={2.25} />
    </span>
  );
}
