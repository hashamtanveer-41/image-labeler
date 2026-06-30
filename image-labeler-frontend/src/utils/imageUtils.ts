import { ACCEPTED_IMAGE_TYPES, MAX_FILE_SIZE_BYTES, MAX_FILE_SIZE_MB } from "../constants";
import type { ImageFile, GalleryStats } from "../types";

export function generateId(): string {
  return `img_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024)            return `${bytes} B`;
  if (bytes < 1024 * 1024)    return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function validateImageFile(file: File): string | null {
  if (!ACCEPTED_IMAGE_TYPES.includes(file.type))
    return `${file.name}: unsupported file type`;
  if (file.size > MAX_FILE_SIZE_BYTES)
    return `${file.name}: exceeds ${MAX_FILE_SIZE_MB} MB limit`;
  return null;
}

export function buildImageFile(file: File): ImageFile {
  return {
    id:         generateId(),
    file,
    previewUrl: URL.createObjectURL(file),
    name:       file.name,
    size:       file.size,
    uploadedAt: new Date().toISOString(),
    status:     "unlabeled",
    label:      "",
    tags:       [],
  };
}

export function computeStats(items: ImageFile[]): GalleryStats {
  return {
    total:     items.length,
    labeled:   items.filter(i => i.status === "labeled").length,
    unlabeled: items.filter(i => i.status === "unlabeled").length,
    reviewing: items.filter(i => i.status === "reviewing").length,
  };
}

export function isDuplicate(existing: ImageFile[], file: File): boolean {
  return existing.some(i => i.name === file.name && i.size === file.size);
}
