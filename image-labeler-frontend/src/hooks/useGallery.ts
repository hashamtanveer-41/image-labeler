import { useState, useCallback, useMemo } from "react";
import type { ImageFile, LabelStatus, SortOption, FilterOption, GalleryStats } from "../types";
import { buildImageFile, validateImageFile, computeStats, isDuplicate } from "../utils/imageUtils";

/**
 * Gallery state hook.
 *
 * ─── Redux migration path ────────────────────────────────────────────────────
 * This hook intentionally mirrors the shape of a Redux slice:
 *   state  → useSelector(selectGallery)
 *   addImages, removeImage, etc. → dispatch(gallerySlice.actions.xxx())
 *
 * When you're ready:
 *   1. Create `src/store/gallerySlice.ts` using the GallerySliceState type.
 *   2. Replace this hook with a thin adapter:
 *        const items    = useSelector(selectItems);
 *        const dispatch = useDispatch();
 *        const addImages = (files) => dispatch(galleryActions.addImages(files));
 *   3. Note: `file` (File object) is not Redux-serializable.
 *      Keep a `fileRegistry: Map<id, File>` in a module-level ref, or
 *      strip `file` from the slice and re-attach it in the component.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export interface GalleryActions {
  addImages:    (files: File[]) => void;
  removeImage:  (id: string) => void;
  updateLabel:  (id: string, label: string) => void;
  updateStatus: (id: string, status: LabelStatus) => void;
  clearAll:     () => void;
  setSortBy:    (sort: SortOption) => void;
  setFilterBy:  (filter: FilterOption) => void;
  clearErrors:  () => void;
}

export interface GalleryState {
  items:         ImageFile[];
  filtered:      ImageFile[];
  stats:         GalleryStats;
  errors:        string[];
  sortBy:        SortOption;
  filterBy:      FilterOption;
}

export type UseGalleryReturn = GalleryState & GalleryActions;

export function useGallery(): UseGalleryReturn {
  const [items,    setItems]    = useState<ImageFile[]>([]);
  const [errors,   setErrors]   = useState<string[]>([]);
  const [sortBy,   setSortBy]   = useState<SortOption>("newest");
  const [filterBy, setFilterBy] = useState<FilterOption>("all");

  const addImages = useCallback((files: File[]) => {
    const newErrors: string[] = [];
    const valid: ImageFile[]  = [];

    files.forEach(file => {
      const err = validateImageFile(file);
      if (err) { newErrors.push(err); return; }
      if (isDuplicate(items, file)) return; // silent skip duplicates
      valid.push(buildImageFile(file));
    });

    if (newErrors.length) setErrors(p => [...p, ...newErrors]);
    if (valid.length)     setItems(p => [...p, ...valid]);
  }, [items]);

  const removeImage = useCallback((id: string) => {
    setItems(p => {
      const img = p.find(i => i.id === id);
      if (img) URL.revokeObjectURL(img.previewUrl);
      return p.filter(i => i.id !== id);
    });
  }, []);

  const updateLabel = useCallback((id: string, label: string) => {
    setItems(p => p.map(img =>
      img.id === id
        ? { ...img, label, status: label.trim() ? "labeled" : "unlabeled" }
        : img
    ));
  }, []);

  const updateStatus = useCallback((id: string, status: LabelStatus) => {
    setItems(p => p.map(img => img.id === id ? { ...img, status } : img));
  }, []);

  const clearAll = useCallback(() => {
    setItems(p => { p.forEach(i => URL.revokeObjectURL(i.previewUrl)); return []; });
    setErrors([]);
  }, []);

  const clearErrors = useCallback(() => setErrors([]), []);

  const filtered = useMemo(() => {
    const base = filterBy === "all" ? [...items] : items.filter(i => i.status === filterBy);
    return base.sort((a, b) => {
      switch (sortBy) {
        case "newest": return new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime();
        case "oldest": return new Date(a.uploadedAt).getTime() - new Date(b.uploadedAt).getTime();
        case "name":   return a.name.localeCompare(b.name);
        case "size":   return b.size - a.size;
        default: return 0;
      }
    });
  }, [items, filterBy, sortBy]);

  const stats = useMemo(() => computeStats(items), [items]);

  return {
    items, filtered, stats, errors, sortBy, filterBy,
    addImages, removeImage, updateLabel, updateStatus,
    clearAll, setSortBy, setFilterBy, clearErrors,
  };
}
