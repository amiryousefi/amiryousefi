import { cn } from "@/lib/utils";

type BadgeProps = {
  children: React.ReactNode;
  variant?: "default" | "cyan" | "purple" | "success" | "warning";
  className?: string;
};

const variants = {
  default: "bg-white/10 text-foreground",
  cyan: "bg-accent-cyan/10 text-accent-cyan border-accent-cyan/20",
  purple: "bg-accent-purple/10 text-accent-purple border-accent-purple/20",
  success: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  warning: "bg-amber-500/10 text-amber-400 border-amber-500/20",
};

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-transparent px-2.5 py-0.5 text-xs font-medium",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
