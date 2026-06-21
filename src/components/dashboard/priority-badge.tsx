import { Badge } from "@/components/ui/badge";
import { PriorityLevel } from "@/lib/types";
import { cn } from "@/lib/utils";

interface PriorityBadgeProps {
  level: PriorityLevel;
  className?: string;
}

export function PriorityBadge({ level, className }: PriorityBadgeProps) {
  const variants: Record<PriorityLevel, string> = {
    Critical: "bg-[#FF5252] hover:bg-[#FF5252]/80 text-white border-none",
    High: "bg-[#FFAB40] hover:bg-[#FFAB40]/80 text-black border-none",
    Medium: "bg-[#FFD740] hover:bg-[#FFD740]/80 text-black border-none",
    Low: "bg-[#69F0AE] hover:bg-[#69F0AE]/80 text-black border-none",
  };

  return (
    <Badge className={cn(variants[level], "font-bold uppercase tracking-wider px-3 py-0.5", className)}>
      {level}
    </Badge>
  );
}
