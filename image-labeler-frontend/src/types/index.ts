// ─── Core domain types ────────────────────────────────────────────────────────

export type LabelStatus = "unlabeled" | "labeled" | "reviewing";

export type SortOption  = "newest" | "oldest" | "name" | "size";
export type FilterOption = "all" | LabelStatus;

/**
 * Represents one image in the local gallery.
 * NOTE: `file` is intentionally kept here for Phase 1 (local previews).
 * When you introduce Redux, move this to a redux slice and either:
 *   (a) keep `file` in a separate ref map (Files aren't serializable), or
 *   (b) strip `file` and use `previewUrl` + upload ID after the upload completes.
 */
export interface ImageFile {
  id:          string;
  file:        File;          // NOT Redux-serializable — handle separately when migrating
  previewUrl:  string;
  name:        string;
  size:        number;
  uploadedAt:  string;        // ISO string (serializable, unlike Date)
  status:      LabelStatus;
  label:       string;
  tags:        string[];
}

/** Derived stats — computed in selector / useMemo */
export interface GalleryStats {
  total:     number;
  labeled:   number;
  unlabeled: number;
  reviewing: number;
}

/**
 * Shape of the gallery slice for future Redux migration.
 * The local hook `useGallery` currently mirrors this shape exactly,
 * so swapping it for `useSelector` + `useDispatch` will be drop-in.
 */
export interface GallerySliceState {
  items:    ImageFile[];
  sortBy:   SortOption;
  filterBy: FilterOption;
}
