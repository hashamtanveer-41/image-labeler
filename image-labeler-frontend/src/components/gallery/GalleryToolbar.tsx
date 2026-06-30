import React from "react";
import type { FilterOption, SortOption } from "../../types";
import { FILTER_OPTIONS, SORT_OPTIONS } from "../../constants";

interface GalleryToolbarProps {
  total:    number;
  showing:  number;
  filterBy: FilterOption;
  sortBy:   SortOption;
  onFilterChange: (f: FilterOption) => void;
  onSortChange:   (s: SortOption)   => void;
  onClearAll:     () => void;
}

export const GalleryToolbar: React.FC<GalleryToolbarProps> = ({
  total, showing, filterBy, sortBy,
  onFilterChange, onSortChange, onClearAll,
}) => (
  <div className="flex flex-wrap items-center justify-between gap-3">
    {/* Filter pills */}
    <div className="flex items-center gap-1.5 flex-wrap">
      {FILTER_OPTIONS.map(({ value, label }) => (
        <button
          key={value}
          onClick={() => onFilterChange(value as FilterOption)}
          className={`
            px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-150
            ${filterBy === value
              ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/20"
              : "bg-slate-800 border border-slate-700/60 text-slate-400 hover:border-indigo-500/30 hover:text-indigo-300 hover:bg-slate-800"
            }
          `}
        >
          {label}
        </button>
      ))}
      {filterBy !== "all" && (
        <span className="text-xs text-slate-600 ml-1">
          {showing} of {total}
        </span>
      )}
    </div>

    {/* Right controls */}
    <div className="flex items-center gap-2">
      <select
        value={sortBy}
        onChange={e => onSortChange(e.target.value as SortOption)}
        className="text-xs bg-slate-800 border border-slate-700/60 rounded-xl
                   px-3 py-1.5 text-slate-400 font-medium cursor-pointer
                   focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500/50
                   hover:border-slate-600 transition-colors"
      >
        {SORT_OPTIONS.map(({ value, label }) => (
          <option key={value} value={value}>{label}</option>
        ))}
      </select>

      {total > 0 && (
        <button
          onClick={onClearAll}
          className="text-xs font-medium text-slate-600 hover:text-red-400
                     px-2.5 py-1.5 rounded-xl hover:bg-red-500/5 border border-transparent
                     hover:border-red-500/10 transition-all"
        >
          Clear all
        </button>
      )}
    </div>
  </div>
);
