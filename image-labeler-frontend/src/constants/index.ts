export const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/bmp",
  "image/tiff",
];

export const MAX_FILE_SIZE_MB = 20;
export const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;

export const SORT_OPTIONS = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "name",   label: "Name (A–Z)" },
  { value: "size",   label: "Largest first" },
] as const;

export const FILTER_OPTIONS = [
  { value: "all",       label: "All" },
  { value: "unlabeled", label: "Unlabeled" },
  { value: "labeled",   label: "Labeled" },
  { value: "reviewing", label: "In Review" },
] as const;
