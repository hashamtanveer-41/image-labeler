import React from "react";
import type { ImageFile, LabelStatus, FilterOption, SortOption } from "../../types";
import { ImageCard } from "./ImageCard";
import { GalleryToolbar } from "./GalleryToolbar";
import { EmptyState } from "../ui/EmptyState";

interface ImageGalleryProps {
  items:       ImageFile[];
  filtered:    ImageFile[];
  filterBy:    FilterOption;
  sortBy:      SortOption;
  onRemove:         (id: string) => void;
  onLabelChange:    (id: string, label: string) => void;
  onStatusChange:   (id: string, status: LabelStatus) => void;
  onFilterChange:   (f: FilterOption) => void;
  onSortChange:     (s: SortOption) => void;
  onClearAll:       () => void;
}

export const ImageGallery: React.FC<ImageGalleryProps> = ({
  items, filtered, filterBy, sortBy,
  onRemove, onLabelChange, onStatusChange,
  onFilterChange, onSortChange, onClearAll,
}) => (
  <div className="flex flex-col gap-5">
    {items.length > 0 && (
      <GalleryToolbar
        total={items.length}
        showing={filtered.length}
        filterBy={filterBy}
        sortBy={sortBy}
        onFilterChange={onFilterChange}
        onSortChange={onSortChange}
        onClearAll={onClearAll}
      />
    )}

    {filtered.length === 0 ? (
      <EmptyState isFiltered={filterBy !== "all"} />
    ) : (
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4">
        {filtered.map(image => (
          <ImageCard
            key={image.id}
            image={image}
            onRemove={onRemove}
            onLabelChange={onLabelChange}
            onStatusChange={onStatusChange}
          />
        ))}
      </div>
    )}
  </div>
);
