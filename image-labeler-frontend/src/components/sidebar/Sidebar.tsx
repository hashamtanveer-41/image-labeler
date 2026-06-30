import React from "react";
import { UploadZone } from "../upload/UploadZone";
import { StatsPanel } from "../upload/StatsPanel";
import { IconTag, IconChevronLeft, IconChevronRight, IconX, IconCheck } from "../ui/Icons";
import type { GalleryStats } from "../../types";

interface SidebarProps {
  stats:         GalleryStats;
  onFilesAdded:  (files: File[]) => void;
  /** Desktop: is the sidebar in icon-only mode */
  collapsed:     boolean;
  onToggle:      () => void;
  /** Mobile: is the drawer open */
  mobileOpen:    boolean;
  onMobileClose: () => void;
}

/** Content that renders in both the desktop sidebar and mobile drawer */
const SidebarContent: React.FC<{
  stats: GalleryStats;
  onFilesAdded: (files: File[]) => void;
  collapsed: boolean;
}> = ({ stats, onFilesAdded, collapsed }) => {
  if (collapsed) {
    return (
      <div className="flex flex-col items-center gap-4 pt-4">
        <UploadZone onFilesAdded={onFilesAdded} collapsed />
        <StatsPanel stats={stats} collapsed />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 p-4 h-full overflow-y-auto">
      {/* Brand mark */}
      <div className="flex items-center gap-2.5 px-1 mb-1">
        <div className="w-8 h-8 rounded-xl bg-indigo-500 flex items-center justify-center flex-shrink-0">
          <IconTag className="w-4 h-4 text-white" />
        </div>
        <div>
          <p className="text-sm font-bold text-slate-100 leading-none">LabelKit</p>
          <p className="text-[10px] text-slate-500 mt-0.5 font-medium tracking-wider uppercase">
            Phase 1
          </p>
        </div>
      </div>

      <div className="h-px bg-slate-800" />

      <div>
        <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest mb-3 px-1">
          Upload
        </p>
        <UploadZone onFilesAdded={onFilesAdded} />
      </div>

      {stats.total > 0 && (
        <>
          <div className="h-px bg-slate-800" />
          <div>
            <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest mb-3 px-1">
              Stats
            </p>
            <StatsPanel stats={stats} />
          </div>

          <div className="h-px bg-slate-800" />
          {/* Quick tips */}
          <div className="rounded-2xl bg-indigo-500/5 border border-indigo-500/10 p-4 space-y-2.5">
            <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">Tips</p>
            {[
              "Click a card's label slot to annotate",
              "Enter to confirm · Esc to cancel",
              "Labeled images can be sent for review",
            ].map((tip, i) => (
              <div key={i} className="flex items-start gap-2">
                <IconCheck className="w-3 h-3 text-indigo-500 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-slate-500 leading-snug">{tip}</p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export const Sidebar: React.FC<SidebarProps> = ({
  stats, onFilesAdded, collapsed, onToggle, mobileOpen, onMobileClose,
}) => {
  return (
    <>
      {/* ── Desktop sidebar ─────────────────────────────────────────────── */}
      <aside
        className={`
          hidden lg:flex flex-col flex-shrink-0
          bg-slate-900 border-r border-slate-800
          transition-all duration-300 ease-in-out relative
          ${collapsed ? "w-[72px]" : "w-72"}
        `}
      >
        {/* Collapse toggle */}
        <button
          onClick={onToggle}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="absolute top-6.5 right-2 -translate-y-1/2 z-10
                     w-6 h-6 rounded-full bg-slate-800 border border-slate-700
                     flex items-center justify-center
                     text-slate-400 hover:text-indigo-400 hover:border-indigo-500/50
                     transition-all duration-150 shadow-lg"
        >
          {collapsed
            ? <IconChevronRight className="w-3 h-3" />
            : <IconChevronLeft  className="w-3 h-3" />
          }
        </button>

        <div className="flex-1 overflow-hidden">
          <SidebarContent stats={stats} onFilesAdded={onFilesAdded} collapsed={collapsed} />
        </div>
      </aside>

      {/* ── Mobile drawer backdrop ───────────────────────────────────────── */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={onMobileClose}
        />
      )}

      {/* ── Mobile drawer ────────────────────────────────────────────────── */}
      <div
        className={`
          fixed top-0 left-0 h-full z-50 w-80 max-w-[85vw]
          bg-slate-900 border-r border-slate-800
          flex flex-col
          transition-transform duration-300 ease-in-out
          lg:hidden
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-indigo-500 flex items-center justify-center">
              <IconTag className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="text-sm font-bold text-slate-100">LabelKit</span>
              <button
                  onClick={onMobileClose}
                  className="w-8 h-8 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center
                       text-slate-400 hover:text-slate-200 transition-colors"
              >
                  <IconX className="w-4 h-4" />
              </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          <SidebarContent stats={stats} onFilesAdded={onFilesAdded} collapsed={false} />
        </div>
      </div>
    </>
  );
};
