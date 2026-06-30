import React from "react";

interface GalleryHeaderProps {
  imageCount: number;
}

/** Shows the gallery title/subtitle on mobile, where TopBar collapses to just hamburger + brand */
export const GalleryHeader: React.FC<GalleryHeaderProps> = ({ imageCount }) => (
  <div className="lg:hidden mb-5">
    <h2 className="text-base font-bold text-slate-100">Image Gallery</h2>
    <p className="text-xs text-slate-500 mt-0.5">
      {imageCount === 0
        ? "Upload images to begin labeling"
        : `${imageCount} image${imageCount !== 1 ? "s" : ""} · tap any label slot to annotate`}
    </p>
  </div>
);
