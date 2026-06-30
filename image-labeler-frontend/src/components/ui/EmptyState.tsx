import React from "react";
import { IconImage } from "./Icons";

interface EmptyStateProps {
  isFiltered: boolean;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ isFiltered }) => (
  <div className="flex flex-col items-center justify-center py-32 text-center px-6">
    <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-5">
      <IconImage className="w-7 h-7 text-indigo-400" />
    </div>
    <p className="text-sm font-semibold text-slate-300">
      {isFiltered ? "No images match this filter" : "Gallery is empty"}
    </p>
    <p className="mt-1.5 text-xs text-slate-500 max-w-xs">
      {isFiltered
        ? "Try switching to a different filter or upload more images."
        : "Drop images into the upload zone on the left to get started."}
    </p>
  </div>
);
