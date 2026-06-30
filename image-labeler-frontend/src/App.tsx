import React, { useState } from "react";
import { Sidebar } from "./components/sidebar/Sidebar";
import { TopBar } from "./components/layout/TopBar";
import { GalleryHeader } from "./components/layout/GalleryHeader";
import { ImageGallery } from "./components/gallery/ImageGallery";
import { ErrorToast } from "./components/ui/ErrorToast";
import { useGallery } from "./hooks/useGallery";

/**
 * App shell.
 *
 * Layout state (sidebarCollapsed, mobileMenuOpen) is local UI state and
 * intentionally stays out of Redux when you migrate — only domain data
 * (the gallery slice) belongs in the store.
 */
const App: React.FC = () => {
  const gallery = useGallery();

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen,   setMobileMenuOpen]   = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 flex">
      <Sidebar
        stats={gallery.stats}
        onFilesAdded={gallery.addImages}
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(c => !c)}
        mobileOpen={mobileMenuOpen}
        onMobileClose={() => setMobileMenuOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <TopBar
          onMobileMenuOpen={() => setMobileMenuOpen(true)}
          imageCount={gallery.stats.total}
        />

        <main className="flex-1 px-4 sm:px-6 py-5 max-w-screen-2xl w-full mx-auto">
          <GalleryHeader imageCount={gallery.stats.total} />

          <ImageGallery
            items={gallery.items}
            filtered={gallery.filtered}
            filterBy={gallery.filterBy}
            sortBy={gallery.sortBy}
            onRemove={gallery.removeImage}
            onLabelChange={gallery.updateLabel}
            onStatusChange={gallery.updateStatus}
            onFilterChange={gallery.setFilterBy}
            onSortChange={gallery.setSortBy}
            onClearAll={gallery.clearAll}
          />
        </main>
      </div>

      <ErrorToast errors={gallery.errors} onClear={gallery.clearErrors} />
    </div>
  );
};

export default App;
