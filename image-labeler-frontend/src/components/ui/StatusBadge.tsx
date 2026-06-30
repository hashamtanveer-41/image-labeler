import React from "react";
import { statusTokens } from "../../constants/tokens";
import type { LabelStatus } from "../../types";

interface StatusBadgeProps {
  status: LabelStatus;
  size?: "xs" | "sm";
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = "sm" }) => {
  const t = statusTokens[status];
  return (
    <span className={`
      inline-flex items-center gap-1.5 rounded-full font-medium border
      ${t.bg} ${t.text} ${t.border}
      ${size === "xs" ? "px-1.5 py-0.5 text-[10px]" : "px-2 py-1 text-xs"}
    `}>
      <span className={`rounded-full flex-shrink-0 ${t.dot} ${size === "xs" ? "w-1 h-1" : "w-1.5 h-1.5"}`} />
      {t.label}
    </span>
  );
};
