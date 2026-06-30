import React, { useState, useRef, useEffect, useCallback } from "react";
import type { ImageFile, LabelStatus } from "../../types";
import { StatusBadge } from "../ui/StatusBadge";
import { IconX, IconTag, IconCheck } from "../ui/Icons";
import { formatFileSize } from "../../utils/imageUtils";

interface ImageCardProps {
  image: ImageFile;
  onRemove:       (id: string) => void;
  onLabelChange:  (id: string, label: string) => void;
  onStatusChange: (id: string, status: LabelStatus) => void;
}

export const ImageCard: React.FC<ImageCardProps> = ({
  image, onRemove, onLabelChange, onStatusChange,
}) => {
  const [localLabel, setLocalLabel] = useState(image.label);
  const [editing,    setEditing]    = useState(false);
  const [imgLoaded,  setImgLoaded]  = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Keep local label in sync if parent updates it (e.g. Redux dispatch)
  useEffect(() => { setLocalLabel(image.label); }, [image.label]);

  const commit = useCallback(() => {
    setEditing(false);
    onLabelChange(image.id, localLabel.trim());
  }, [image.id, localLabel, onLabelChange]);

  const startEditing = () => {
    setEditing(true);
    setTimeout(() => inputRef.current?.focus(), 0);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter")  inputRef.current?.blur();
    if (e.key === "Escape") { setLocalLabel(image.label); setEditing(false); }
  };

  return (
    <div className="group relative bg-slate-900 rounded-2xl border border-slate-700/50 overflow-hidden
                    hover:border-indigo-500/30 hover:shadow-xl hover:shadow-black/30
                    transition-all duration-200 flex flex-col">

      {/* ── Image thumbnail ───────────────────────────────────────────── */}
      <div className="relative aspect-[4/3] bg-slate-800 overflow-hidden flex-shrink-0">
        {!imgLoaded && (
          <div className="absolute inset-0 bg-slate-800 animate-pulse" />
        )}
        <img
          src={image.previewUrl}
          alt={image.name}
          onLoad={() => setImgLoaded(true)}
          className={`w-full h-full object-cover transition-all duration-300 group-hover:scale-[1.02]
            ${imgLoaded ? "opacity-100" : "opacity-0"}`}
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent
                        opacity-0 group-hover:opacity-100 transition-opacity duration-200" />

        {/* Remove button */}
        <button
          onClick={() => onRemove(image.id)}
          title="Remove image"
          className="absolute top-2 right-2 w-7 h-7 rounded-lg bg-slate-900/80 backdrop-blur-sm
                     border border-slate-700/50 flex items-center justify-center
                     text-slate-500 hover:text-red-400 hover:border-red-500/30 hover:bg-red-500/10
                     transition-all duration-150 opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100"
        >
          <IconX className="w-3 h-3" />
        </button>

        {/* Status badge */}
        <div className="absolute bottom-2 left-2">
          <StatusBadge status={image.status} size="xs" />
        </div>
      </div>

      {/* ── Card body ─────────────────────────────────────────────────── */}
      <div className="flex flex-col gap-2.5 p-3 flex-1">
        {/* File info */}
        <div className="min-w-0">
          <p className="text-xs font-semibold text-slate-300 truncate leading-tight" title={image.name}>
            {image.name}
          </p>
          <p className="text-[10px] text-slate-600 mt-0.5 font-medium">
            {formatFileSize(image.size)}
          </p>
        </div>

        {/* Label input / display */}
        {editing ? (
          <div className="relative">
            <input
              ref={inputRef}
              value={localLabel}
              onChange={e => setLocalLabel(e.target.value)}
              onBlur={commit}
              onKeyDown={handleKeyDown}
              placeholder="Type a label…"
              className="w-full text-xs px-2.5 py-2 rounded-xl
                         bg-slate-800 border border-indigo-500/50 text-slate-200
                         placeholder-slate-600 outline-none
                         focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/20
                         transition-all pr-8"
            />
            <button
              onMouseDown={e => { e.preventDefault(); commit(); }}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-indigo-400 hover:text-indigo-300"
            >
              <IconCheck className="w-3 h-3" />
            </button>
          </div>
        ) : (
          <button
            onClick={startEditing}
            className={`
              w-full text-left text-xs px-2.5 py-2 rounded-xl border transition-all duration-150
              flex items-center gap-2 font-medium
              ${image.label
                ? "bg-emerald-500/5 border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/10"
                : "bg-slate-800/60 border-dashed border-slate-700 text-slate-600 hover:border-indigo-500/40 hover:text-indigo-400 hover:bg-indigo-500/5"
              }
            `}
          >
            {image.label ? (
              <>
                <IconCheck className="w-3 h-3 text-emerald-500 flex-shrink-0" />
                <span className="truncate">{image.label}</span>
              </>
            ) : (
              <>
                <IconTag className="w-3 h-3 flex-shrink-0" />
                <span>Add label</span>
              </>
            )}
          </button>
        )}

        {/* Status transition button */}
        {image.status === "labeled" && (
          <button
            onClick={() => onStatusChange(image.id, "reviewing")}
            className="text-[10px] font-semibold text-violet-500 hover:text-violet-300
                       py-1 text-center transition-colors rounded-lg hover:bg-violet-500/5"
          >
            Send for review →
          </button>
        )}
        {image.status === "reviewing" && (
          <button
            onClick={() => onStatusChange(image.id, "labeled")}
            className="text-[10px] font-semibold text-emerald-500 hover:text-emerald-300
                       py-1 text-center transition-colors rounded-lg hover:bg-emerald-500/5"
          >
            ← Back to labeled
          </button>
        )}
      </div>
    </div>
  );
};
