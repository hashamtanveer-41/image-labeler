import React from "react";
import type { UploadStats } from "../../types";

interface StatsBarProps {
  stats: UploadStats;
}

export const StatsBar: React.FC<StatsBarProps> = ({ stats }) => {
  if (stats.total === 0) return null;

  const labeledPct = stats.total > 0 ? (stats.labeled / stats.total) * 100 : 0;
  const reviewingPct = stats.total > 0 ? (stats.reviewing / stats.total) * 100 : 0;
  const unlabeledPct = stats.total > 0 ? (stats.unlabeled / stats.total) * 100 : 0;

  const statItems = [
    { label: "Total", value: stats.total, color: "text-gray-700" },
    { label: "Labeled", value: stats.labeled, color: "text-emerald-600" },
    { label: "Unlabeled", value: stats.unlabeled, color: "text-amber-600" },
    { label: "In Review", value: stats.reviewing, color: "text-violet-600" },
  ];

  return (
    <div className="bg-white rounded-xl border border-gray-100 p-4 space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Progress</span>
        <span className="text-xs font-medium text-gray-400">
          {Math.round(labeledPct)}% complete
        </span>
      </div>

      {/* Progress bar */}
      <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden flex">
        <div
          className="h-full bg-emerald-400 transition-all duration-500 ease-out rounded-l-full"
          style={{ width: `${labeledPct}%` }}
        />
        <div
          className="h-full bg-violet-400 transition-all duration-500 ease-out"
          style={{ width: `${reviewingPct}%` }}
        />
        <div
          className="h-full bg-amber-300 transition-all duration-500 ease-out"
          style={{ width: `${unlabeledPct}%` }}
        />
      </div>

      {/* Stat pills */}
      <div className="grid grid-cols-4 gap-2">
        {statItems.map((item) => (
          <div key={item.label} className="text-center">
            <p className={`text-lg font-bold leading-none ${item.color}`}>{item.value}</p>
            <p className="mt-1 text-[10px] text-gray-400 font-medium">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
