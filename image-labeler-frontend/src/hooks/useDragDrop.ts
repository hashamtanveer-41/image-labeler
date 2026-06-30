import { useState, useCallback, useRef } from "react";

interface UseDragDropOptions {
  onDrop: (files: File[]) => void;
}

export function useDragDrop({ onDrop }: UseDragDropOptions) {
  const [isDragging, setIsDragging] = useState(false);
  const counter = useRef(0);

  const onDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    counter.current += 1;
    if (e.dataTransfer.items?.length) setIsDragging(true);
  }, []);

  const onDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    counter.current -= 1;
    if (counter.current === 0) setIsDragging(false);
  }, []);

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
  }, []);

  const onDropEvt = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    counter.current = 0;
    const files = Array.from(e.dataTransfer.files);
    if (files.length) onDrop(files);
  }, [onDrop]);

  return {
    isDragging,
    dragHandlers: { onDragEnter, onDragLeave, onDragOver, onDrop: onDropEvt },
  };
}
