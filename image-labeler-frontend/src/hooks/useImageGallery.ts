import { useState, useCallback, useMemo } from "react";
import type { ImageFile, LabelStatus, SortOption, FilterOption } from "../types";
import { createImageFile, isValidImageFile, revokeImagePreviews, computeStats } from "../utils/imageUtils";

export interface UseImageGalleryReturn {
  images: ImageFile[];
  filteredImages: ImageFile[];
  stats: ReturnType<typeof computeStats>;
  errors: string[];
  sortBy: SortOption;
  filterBy: FilterOption;
  addImages: (files: File[]) => void;
  removeImage: (id: string) => void;
  updateLabel: (id: string, label: string) => void;
  updateStatus: (id: string, status: LabelStatus) => void;
  clearErrors: () => void;
  clearAll: () => void;
  setSortBy: (sort: SortOption) => void;
  setFilterBy: (filter: FilterOption) => void;
}

export function useImageGallery(): UseImageGalleryReturn {
  const [images, setImages] = useState<ImageFile[]>([]);
  const [errors, setErrors] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [filterBy, setFilterBy] = useState<FilterOption>("all");

  const addImages = useCallback((files: File[]) => {
    const newErrors: string[] = [];
    const validFiles: ImageFile[] = [];

    files.forEach((file) => {
      const { valid, error } = isValidImageFile(file);
      if (!valid && error) {
        newErrors.push(error);
      } else {
        validFiles.push(createImageFile(file));
      }
    });

    if (newErrors.length > 0) setErrors((prev) => [...prev, ...newErrors]);
    if (validFiles.length > 0) {
      setImages((prev) => {
        // deduplicate by name + size
        const existing = new Set(prev.map((i) => `${i.name}_${i.size}`));
        const unique = validFiles.filter((f) => !existing.has(`${f.name}_${f.size}`));
        return [...prev, ...unique];
      });
    }
  }, []);

  const removeImage = useCallback((id: string) => {
    setImages((prev) => {
      const toRemove = prev.find((i) => i.id === id);
      if (toRemove) URL.revokeObjectURL(toRemove.previewUrl);
      return prev.filter((i) => i.id !== id);
    });
  }, []);

  const updateLabel = useCallback((id: string, label: string) => {
    setImages((prev) =>
      prev.map((img) =>
        img.id === id
          ? { ...img, label, status: label.trim() ? "labeled" : "unlabeled" }
          : img
      )
    );
  }, []);

  const updateStatus = useCallback((id: string, status: LabelStatus) => {
    setImages((prev) =>
      prev.map((img) => (img.id === id ? { ...img, status } : img))
    );
  }, []);

  const clearErrors = useCallback(() => setErrors([]), []);

  const clearAll = useCallback(() => {
    setImages((prev) => {
      revokeImagePreviews(prev);
      return [];
    });
    setErrors([]);
  }, []);

  const filteredImages = useMemo(() => {
    let result = [...images];

    if (filterBy !== "all") {
      result = result.filter((img) => img.status === filterBy);
    }

    result.sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return b.uploadedAt.getTime() - a.uploadedAt.getTime();
        case "oldest":
          return a.uploadedAt.getTime() - b.uploadedAt.getTime();
        case "name":
          return a.name.localeCompare(b.name);
        case "size":
          return b.size - a.size;
        default:
          return 0;
      }
    });

    return result;
  }, [images, filterBy, sortBy]);

  const stats = useMemo(() => computeStats(images), [images]);

  return {
    images,
    filteredImages,
    stats,
    errors,
    sortBy,
    filterBy,
    addImages,
    removeImage,
    updateLabel,
    updateStatus,
    clearErrors,
    clearAll,
    setSortBy,
    setFilterBy,
  };
}
