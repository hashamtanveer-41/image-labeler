import React from "react";
import { UploadZone } from "../upload/UploadZone";
import { StatsBar } from "../upload/StatsBar";
import type { UploadStats } from "../../types";

interface SidebarProps {
  stats: UploadStats;
  onFilesAdded: (files: File[]) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ stats, onFilesAdded }) => {
  return (
    <aside className="w-full lg:w-72 xl:w-80 flex-shrink-0 flex flex-col gap-4">
      <div className="lg:sticky lg:top-6 space-y-4">
        <UploadZone onFilesAdded={onFilesAdded} imageCount={stats.total} />
        <StatsBar stats={stats} />

        {stats.total > 0 && (
          <div className="bg-indigo-50 rounded-xl border border-indigo-100 p-4 space-y-2">
            <p className="text-xs font-semibold text-indigo-700">Quick tips</p>
            <ul className="space-y-1.5 text-[11px] text-indigo-500">
              <li className="flex items-start gap-2">
                <span className="mt-0.5 w-3.5 h-3.5 flex-shrink-0 text-indigo-400">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </span>
                Click a card's label slot to add or edit a label
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 w-3.5 h-3.5 flex-shrink-0 text-indigo-400">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </span>
                Press Enter to confirm · Esc to cancel
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 w-3.5 h-3.5 flex-shrink-0 text-indigo-400">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </span>
                Labeled images can be sent for review
              </li>
            </ul>
          </div>
        )}
      </div>
    </aside>
  );
};
