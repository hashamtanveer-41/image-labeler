import React from "react";
import { IconMenu, IconTag } from "../ui/Icons";

interface TopBarProps {
  onMobileMenuOpen: () => void;
  imageCount: number;
}

export const TopBar: React.FC<TopBarProps> = ({ onMobileMenuOpen, imageCount }) => (
  <header className="sticky top-0 z-30 flex items-center justify-between gap-3
                     px-4 lg:px-6 py-3 bg-slate-950/90 backdrop-blur-md
                     border-b border-slate-800">
    {/* Left: hamburger (mobile only) + brand (mobile only, since desktop shows it in sidebar) */}
    <div className="flex items-center gap-3 min-w-0">
      <button
        onClick={onMobileMenuOpen}
        className="lg:hidden w-9 h-9 rounded-xl bg-slate-900 border border-slate-800
                   flex items-center justify-center text-slate-400 hover:text-indigo-400
                   hover:border-indigo-500/30 transition-colors flex-shrink-0"
      >
        <IconMenu className="w-4.5 h-4.5" />
      </button>

      <div className="flex items-center gap-2 lg:hidden min-w-0">
        <div className="w-7 h-7 rounded-lg bg-indigo-500 flex items-center justify-center flex-shrink-0">
          <IconTag className="w-3.5 h-3.5 text-white" />
        </div>
        <span className="text-sm font-bold text-slate-100 truncate">LabelKit</span>
      </div>

      <div className="hidden lg:block min-w-0">
        <h2 className="text-base font-bold text-slate-100">Image Gallery</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          {imageCount === 0
            ? "Upload images to begin labeling"
            : `${imageCount} image${imageCount !== 1 ? "s" : ""} · click any label slot to annotate`}
        </p>
      </div>
    </div>

    {/* Right: status pill */}
    <div className="flex items-center gap-2 flex-shrink-0">
      <span className="hidden sm:flex items-center gap-1.5 text-[11px] font-medium text-slate-500
                       bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        Local preview
      </span>
    </div>
  </header>
);
