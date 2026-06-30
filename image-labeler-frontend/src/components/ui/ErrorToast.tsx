import React, { useEffect } from "react";
import { IconX, IconWarning } from "./Icons";

interface ToastProps {
  errors: string[];
  onClear: () => void;
}

export const ErrorToast: React.FC<ToastProps> = ({ errors, onClear }) => {
  useEffect(() => {
    if (!errors.length) return;
    const t = setTimeout(onClear, 5000);
    return () => clearTimeout(t);
  }, [errors, onClear]);

  if (!errors.length) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[100] w-full max-w-sm animate-in slide-in-from-bottom-4 duration-300">
      <div className="bg-slate-900 border border-red-500/20 rounded-2xl shadow-2xl shadow-black/40 overflow-hidden">
        {/* Red top accent bar */}
        <div className="h-0.5 w-full bg-gradient-to-r from-red-500 to-red-400" />

        <div className="p-4 flex items-start gap-3">
          <div className="w-8 h-8 rounded-xl bg-red-500/10 flex items-center justify-center flex-shrink-0 mt-0.5">
            <IconWarning className="w-4 h-4 text-red-400" />
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-slate-100">
              {errors.length === 1 ? "Upload failed" : `${errors.length} files rejected`}
            </p>
            <ul className="mt-1.5 space-y-1">
              {errors.slice(0, 3).map((err, i) => (
                <li key={i} className="text-xs text-slate-400 truncate">{err}</li>
              ))}
              {errors.length > 3 && (
                <li className="text-xs text-slate-500">+{errors.length - 3} more</li>
              )}
            </ul>
          </div>

          <button
            onClick={onClear}
            className="text-slate-600 hover:text-slate-400 transition-colors flex-shrink-0 p-1 rounded-lg hover:bg-slate-800"
          >
            <IconX className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
