import React from "react";
import type { GalleryStats } from "../../types";
import { statusTokens } from "../../constants/tokens";

interface StatsPanelProps {
  stats: GalleryStats;
  collapsed?: boolean;
}

const statConfig = [
  { key: "labeled"   as const, label: "Labeled",   tokenKey: "labeled"   as const },
  { key: "unlabeled" as const, label: "Pending",   tokenKey: "unlabeled" as const },
  { key: "reviewing" as const, label: "In Review", tokenKey: "reviewing" as const },
];

export const StatsPanel: React.FC<StatsPanelProps> = ({ stats, collapsed = false }) => {
  if (!stats.total) return null;

  const labeledPct   = (stats.labeled   / stats.total) * 100;
  const reviewingPct = (stats.reviewing / stats.total) * 100;
  const unlabeledPct = (stats.unlabeled / stats.total) * 100;

  if (collapsed) {
    return (
      <div className="flex flex-col items-center gap-2 px-2">
        {statConfig.map(({ key, tokenKey }) => {
          const t = statusTokens[tokenKey];
          return (
            <div key={key} title={`${stats[key]} ${tokenKey}`}
              className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold border ${t.bg} ${t.text} ${t.border}`}
            >
              {stats[key]}
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="bg-slate-800/50 rounded-2xl border border-slate-700/50 p-4 space-y-4">
      {/* Header row */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Progress</span>
        <span className="text-xs font-mono text-slate-500">{Math.round(labeledPct)}%</span>
      </div>

      {/* Segmented progress bar */}
      <div className="h-1.5 w-full bg-slate-700/60 rounded-full overflow-hidden flex gap-px">
        <div className="h-full bg-emerald-400 rounded-l-full transition-all duration-700 ease-out"
          style={{ width: `${labeledPct}%` }} />
        <div className="h-full bg-violet-400 transition-all duration-700 ease-out"
          style={{ width: `${reviewingPct}%` }} />
        <div className="h-full bg-amber-400 rounded-r-full transition-all duration-700 ease-out"
          style={{ width: `${unlabeledPct > 0 ? unlabeledPct : 0}%` }} />
      </div>

      {/* Stat grid */}
      <div className="grid grid-cols-2 gap-2">
        {/* Total */}
        <div className="col-span-2 bg-slate-800 rounded-xl border border-slate-700/50 px-3 py-2.5 flex items-center justify-between">
          <span className="text-xs text-slate-400 font-medium">Total images</span>
          <span className="text-lg font-bold text-slate-100 font-mono">{stats.total}</span>
        </div>

        {statConfig.map(({ key, label, tokenKey }) => {
          const t = statusTokens[tokenKey];
          return (
            <div key={key} className={`rounded-xl border px-3 py-2.5 ${t.bg} ${t.border}`}>
              <p className={`text-lg font-bold font-mono leading-none ${t.text}`}>{stats[key]}</p>
              <p className="mt-1 text-[10px] font-semibold text-slate-500 uppercase tracking-wide">{label}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
