# Redux migration notes

This folder is empty for now — Phase 1 uses local React state (`useGallery` hook)
to keep things simple while the UI is still taking shape.

## When you're ready to add Redux

1. **Install dependencies**
   ```
   npm install @reduxjs/toolkit react-redux
   ```

2. **Create `gallerySlice.ts`** in this folder, using `GallerySliceState` from
   `src/types/index.ts` as the state shape — it was modeled to match 1:1.

   ```ts
   import { createSlice, PayloadAction } from "@reduxjs/toolkit";
   import type { GallerySliceState, ImageFile, LabelStatus, SortOption, FilterOption } from "../types";

   const initialState: GallerySliceState = {
     items: [],
     sortBy: "newest",
     filterBy: "all",
   };

   const gallerySlice = createSlice({
     name: "gallery",
     initialState,
     reducers: {
       imagesAdded(state, action: PayloadAction<ImageFile[]>) { /* ... */ },
       imageRemoved(state, action: PayloadAction<string>) { /* ... */ },
       labelUpdated(state, action: PayloadAction<{ id: string; label: string }>) { /* ... */ },
       statusUpdated(state, action: PayloadAction<{ id: string; status: LabelStatus }>) { /* ... */ },
       sortChanged(state, action: PayloadAction<SortOption>) { state.sortBy = action.payload; },
       filterChanged(state, action: PayloadAction<FilterOption>) { state.filterBy = action.payload; },
       galleryCleared(state) { state.items = []; },
     },
   });

   export const galleryActions = gallerySlice.actions;
   export default gallerySlice.reducer;
   ```

3. **Important: `File` objects are not Redux-serializable.**
   Two options:
   - Keep a module-level `Map<id, File>` alongside the slice (simplest), or
   - Strip `file` from `ImageFile` entirely once Phase 2 (actual upload) lands,
     since after upload you won't need the raw File anymore — just the
     server URL.

4. **Create `store.ts`**
   ```ts
   import { configureStore } from "@reduxjs/toolkit";
   import galleryReducer from "./gallerySlice";

   export const store = configureStore({
     reducer: { gallery: galleryReducer },
   });

   export type RootState = ReturnType<typeof store.getState>;
   export type AppDispatch = typeof store.dispatch;
   ```

5. **Create `selectors.ts`** — mirror the `filtered` / `stats` memoized
   values currently computed inside `useGallery` with `createSelector`
   from reselect (bundled with RTK).

6. **Replace `useGallery()`** in `App.tsx` with `useSelector` + `useDispatch`.
   Every component below `App` (`Sidebar`, `ImageGallery`, `ImageCard`, etc.)
   takes plain props — none of them import the hook directly, so this swap
   touches exactly one file.
