import React, { useRef } from "react";
import { useDragDrop } from "../../hooks/useDragDrop";
import { ACCEPTED_IMAGE_TYPES, MAX_FILE_SIZE_MB } from "../../constants";
import { IconUpload, IconRelease } from "../ui/Icons";

interface UploadZoneProps {
  onFilesAdded: (files: File[]) => void;
  collapsed?: boolean;
}

export const UploadZone: React.FC<UploadZoneProps> = ({ onFilesAdded, collapsed = false }) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const { isDragging, dragHandlers } = useDragDrop({ onDrop: onFilesAdded });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.length) {
      onFilesAdded(Array.from(e.target.files));
      e.target.value = "";
    }
  };

  // Collapsed: just an icon button
  if (collapsed) {
    return (
      <button
        onClick={() => inputRef.current?.click()}
        title="Upload images"
        className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 hover:bg-indigo-500/20 hover:border-indigo-500/40 transition-all flex items-center justify-center text-indigo-400 mx-auto"
      >
        <IconUpload className="w-4 h-4" />
        <input
          ref={inputRef} type="file" multiple
          accept={ACCEPTED_IMAGE_TYPES.join(",")}
          onChange={handleFileChange}
          className="hidden"
        />
      </button>
    );
  }

  return (
    <div
      {...dragHandlers}
      onClick={() => inputRef.current?.click()}
      className={`
        relative cursor-pointer rounded-2xl border-2 border-dashed transition-all duration-200 select-none group
        ${isDragging
          ? "border-indigo-400 bg-indigo-500/10 scale-[1.01]"
          : "border-slate-700 bg-slate-800/40 hover:border-indigo-500/50 hover:bg-indigo-500/5"
        }
      `}
    >
      {isDragging && (
        <div className="absolute inset-0 rounded-2xl ring-2 ring-indigo-500/30 ring-offset-2 ring-offset-slate-900 pointer-events-none" />
      )}

      <div className="flex flex-col items-center justify-center px-6 py-10 gap-4">
        <div className={`
          w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-200
          ${isDragging
            ? "bg-indigo-500/20 border border-indigo-500/40"
            : "bg-slate-800 border border-slate-700 group-hover:border-indigo-500/30 group-hover:bg-indigo-500/5"
          }
        `}>
          {isDragging
            ? <IconRelease className="w-6 h-6 text-indigo-400" />
            : <IconUpload  className="w-6 h-6 text-slate-400 group-hover:text-indigo-400 transition-colors" />
          }
        </div>

        <div className="text-center">
          <p className={`text-sm font-semibold transition-colors ${isDragging ? "text-indigo-300" : "text-slate-300"}`}>
            {isDragging ? "Release to upload" : "Drop images here"}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            or{" "}
            <span className="text-indigo-400 font-medium group-hover:text-indigo-300 transition-colors">
              browse files
            </span>
          </p>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap justify-center">
          {["JPG", "PNG", "WEBP", "GIF"].map(fmt => (
            <span key={fmt} className="px-2 py-0.5 bg-slate-800 border border-slate-700 rounded-md text-[10px] font-bold text-slate-500 tracking-wide">
              {fmt}
            </span>
          ))}
          <span className="text-[10px] text-slate-600">· up to {MAX_FILE_SIZE_MB} MB</span>
        </div>
      </div>

      <input
        ref={inputRef} type="file" multiple
        accept={ACCEPTED_IMAGE_TYPES.join(",")}
        onChange={handleFileChange}
        className="hidden"
      />
    </div>
  );
};
