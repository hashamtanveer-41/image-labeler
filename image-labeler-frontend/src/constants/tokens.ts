/**
 * Design tokens — single source of truth.
 * All Tailwind class strings that encode brand decisions live here.
 * Components import from here so a palette change is one-file.
 */

// ─── Surface scale (navy slate) ───────────────────────────────────────────────
export const surface = {
  /** Page background */
  base:    "bg-slate-950",          // #020617
  /** Cards, panels */
  raised:  "bg-slate-900",          // #0f172a
  /** Hover states, subtle elevation */
  overlay: "bg-slate-800",          // #1e293b
  /** Input fields, inner wells */
  inset:   "bg-slate-800/60",
  /** Borders */
  border:  "border-slate-700/60",
  borderHover: "border-slate-600",
} as const;

// ─── Brand accent (indigo) ────────────────────────────────────────────────────
export const accent = {
  solid:   "bg-indigo-500",
  hover:   "hover:bg-indigo-400",
  text:    "text-indigo-400",
  textHover: "hover:text-indigo-300",
  ring:    "ring-indigo-500/40",
  subtle:  "bg-indigo-500/10",
  subtleBorder: "border-indigo-500/30",
  glow:    "shadow-indigo-500/20",
} as const;

// ─── Text scale ───────────────────────────────────────────────────────────────
export const text = {
  primary:   "text-slate-100",
  secondary: "text-slate-400",
  muted:     "text-slate-500",
  inverse:   "text-white",
} as const;

// ─── Status badge tokens ──────────────────────────────────────────────────────
export const statusTokens = {
  unlabeled: {
    bg:     "bg-amber-500/10",
    text:   "text-amber-400",
    border: "border-amber-500/30",
    dot:    "bg-amber-400",
    label:  "Unlabeled",
  },
  labeled: {
    bg:     "bg-emerald-500/10",
    text:   "text-emerald-400",
    border: "border-emerald-500/30",
    dot:    "bg-emerald-400",
    label:  "Labeled",
  },
  reviewing: {
    bg:     "bg-violet-500/10",
    text:   "text-violet-400",
    border: "border-violet-500/30",
    dot:    "bg-violet-400",
    label:  "In Review",
  },
} as const;

// ─── Sidebar widths (used in layout calculations) ─────────────────────────────
export const sidebarWidth = {
  expanded:  "w-72",   // 288px
  collapsed: "w-16",   // 64px
} as const;
