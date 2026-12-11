import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
  CheckCircle2,
  Move,
} from 'lucide-react';
import type { ArchiveRecord } from '../data/content';
import { LUXURY_EASE } from './MotionPrimitives';

interface ArchiveLightboxProps {
  records: ArchiveRecord[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function ArchiveLightbox({
  records,
  activeIndex,
  onClose,
  onNavigate,
}: ArchiveLightboxProps) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [dragOrigin, setDragOrigin] = useState({ x: 0, y: 0 });
  const [direction, setDirection] = useState<1 | -1>(1);
  const [imageLoaded, setImageLoaded] = useState(false);

  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < records.length;
  const record = isOpen ? records[activeIndex] : null;

  useEffect(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setImageLoaded(false);
  }, [activeIndex]);

  const navigateWithDirection = (nextIndex: number, dir: 1 | -1) => {
    setDirection(dir);
    onNavigate(nextIndex);
  };

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        navigateWithDirection((activeIndex + 1) % records.length, 1);
      }
      if (e.key === 'ArrowLeft') {
        navigateWithDirection((activeIndex - 1 + records.length) % records.length, -1);
      }
      if (e.key === '+' || e.key === '=') {
        setZoom((z) => Math.min(3, Number((z + 0.35).toFixed(2))));
      }
      if (e.key === '-') {
        setZoom((z) => {
          const next = Math.max(1, Number((z - 0.35).toFixed(2)));
          if (next === 1) setPan({ x: 0, y: 0 });
          return next;
        });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, records.length, onClose, onNavigate]);

  const handleZoomIn = () => setZoom((z) => Math.min(3, Number((z + 0.4).toFixed(2))));
  const handleZoomOut = () => {
    setZoom((z) => {
      const next = Math.max(1, Number((z - 0.4).toFixed(2)));
      if (next === 1) setPan({ x: 0, y: 0 });
      return next;
    });
  };
  const handleReset = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaY) < 4) return;
    setZoom((z) => {
      const delta = e.deltaY < 0 ? 0.2 : -0.2;
      const next = Math.min(3, Math.max(1, Number((z + delta).toFixed(2))));
      if (next === 1) setPan({ x: 0, y: 0 });
      return next;
    });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (zoom <= 1) return;
    setDragging(true);
    setDragOrigin({ x: e.clientX - pan.x, y: e.clientY - pan.y });
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || zoom <= 1) return;
    const maxOffset = (zoom - 1) * 260;
    const nextX = Math.max(-maxOffset, Math.min(maxOffset, e.clientX - dragOrigin.x));
    const nextY = Math.max(-maxOffset, Math.min(maxOffset, e.clientY - dragOrigin.y));
    setPan({ x: nextX, y: nextY });
  };

  const handlePointerUp = () => {
    setDragging(false);
  };

  return (
    <AnimatePresence>
      {isOpen && record && activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: LUXURY_EASE }}
          className="fixed inset-0 z-50 flex flex-col bg-[#160409]/96 backdrop-blur-md text-[#FFF4DF]"
          role="dialog"
          aria-modal="true"
          aria-label={record.titleEnglish}
        >
          {/* Top Museum Toolbar */}
          <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3.5 border-b border-[#C69A45]/28 bg-[#24060F]/92">
            <div className="min-w-0">
              <p className="text-xs text-[#E2C17A] tabular-nums">
                Archival Plate {activeIndex + 1} of {records.length} · {record.categoryLabel}
              </p>
              <h3 className="font-serif text-base sm:text-lg font-semibold text-[#FFF4DF] truncate">
                {record.titleEnglish}
              </h3>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {zoom > 1 && (
                <span className="hidden md:inline-flex items-center gap-1 mr-2 text-xs text-[#FFF4DF]/70">
                  <Move className="w-3.5 h-3.5 text-[#E2C17A]" aria-hidden="true" />
                  <span>Drag to pan</span>
                </span>
              )}
              <button
                type="button"
                onClick={handleZoomOut}
                disabled={zoom <= 1}
                aria-label="Zoom out"
                className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#C69A45]/35 text-[#FFF4DF] hover:bg-[#5B1424] hover:border-[#E2C17A] disabled:opacity-40 transition-colors cursor-pointer"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="hidden sm:inline-block min-w-[3.2rem] text-center text-xs text-[#E2C17A] tabular-nums">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={handleZoomIn}
                disabled={zoom >= 3}
                aria-label="Zoom in"
                className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#C69A45]/35 text-[#FFF4DF] hover:bg-[#5B1424] hover:border-[#E2C17A] disabled:opacity-40 transition-colors cursor-pointer"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleReset}
                aria-label="Reset zoom"
                className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#C69A45]/35 text-[#FFF4DF] hover:bg-[#5B1424] hover:border-[#E2C17A] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close image viewer"
                className="ml-1 inline-flex items-center justify-center w-9 h-9 rounded-md bg-[#C69A45] text-[#2B0712] hover:bg-[#E2C17A] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Main Exhibition Stage */}
          <div
            onWheel={handleWheel}
            className="relative flex-1 flex items-center justify-center overflow-hidden px-4 sm:px-16 py-5"
          >
            {records.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    navigateWithDirection((activeIndex - 1 + records.length) % records.length, -1)
                  }
                  aria-label="Previous record"
                  className="absolute left-3 sm:left-5 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#24060F]/90 border border-[#C69A45]/55 text-[#FFF4DF] hover:bg-[#5B1424] hover:border-[#E2C17A] hover:scale-105 transition-all cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => navigateWithDirection((activeIndex + 1) % records.length, 1)}
                  aria-label="Next record"
                  className="absolute right-3 sm:right-5 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#24060F]/90 border border-[#C69A45]/55 text-[#FFF4DF] hover:bg-[#5B1424] hover:border-[#E2C17A] hover:scale-105 transition-all cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            <div
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onDoubleClick={() => {
                if (zoom > 1) {
                  handleReset();
                } else {
                  setZoom(2);
                }
              }}
              className={`relative max-w-4xl max-h-full flex items-center justify-center select-none ${
                zoom > 1 ? (dragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-zoom-in'
              }`}
            >
              {!imageLoaded && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-64 h-48 rounded-lg bg-[#2B0712]/70 border border-[#C69A45]/30 animate-pulse" />
                </div>
              )}

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={record.id}
                  initial={{ opacity: 0, x: direction * 28, scale: 0.97 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: direction * -28, scale: 0.97 }}
                  transition={{ duration: 0.26, ease: LUXURY_EASE }}
                  className="flex items-center justify-center"
                >
                  <img
                    src={record.image}
                    alt={record.titleEnglish}
                    referrerPolicy="no-referrer"
                    onLoad={() => setImageLoaded(true)}
                    style={{
                      transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                      transition: dragging ? 'none' : 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                    draggable={false}
                    className="max-h-[52vh] sm:max-h-[58vh] w-auto object-contain rounded-lg border border-[#C69A45]/55 shadow-[0_24px_60px_rgba(0,0,0,0.65)] bg-[#F5E8CF]"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Bottom Archival Metadata & Thumbnail Filmstrip */}
          <div className="border-t border-[#C69A45]/28 bg-[#24060F]/96 px-4 sm:px-8 py-3.5 space-y-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={record.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.22, ease: LUXURY_EASE }}
                className="max-w-5xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  {record.titleHindi && (
                    <p
                      className="text-base sm:text-lg text-[#E2C17A]"
                      style={{ fontFamily: 'var(--font-devanagari)' }}
                    >
                      {record.titleHindi}
                    </p>
                  )}
                  <p className="text-sm text-[#FFF4DF]/90 leading-relaxed max-w-3xl">
                    {record.description}
                  </p>
                  {record.outcomeNote && (
                    <p className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#E2C17A] font-medium pt-0.5">
                      <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{record.outcomeNote}</span>
                    </p>
                  )}
                </div>

                <div className="shrink-0 text-xs text-[#FFF4DF]/75 md:text-right space-y-0.5">
                  <p className="font-medium text-[#E2C17A]">{record.source}</p>
                  <p className="tabular-nums">{record.date}</p>
                  <p className="text-[#FFF4DF]/55">Scroll or double-click image to zoom</p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Desktop/Tablet Filmstrip for effortless museum switching */}
            {records.length > 1 && (
              <div className="hidden sm:flex items-center justify-center gap-2 pt-2 border-t border-[#C69A45]/18 overflow-x-auto max-w-5xl mx-auto">
                {records.map((item, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => navigateWithDirection(idx, idx > activeIndex ? 1 : -1)}
                      aria-label={`View ${item.titleEnglish}`}
                      className={`relative w-14 h-10 rounded overflow-hidden border transition-all shrink-0 cursor-pointer ${
                        active
                          ? 'border-[#E2C17A] ring-2 ring-[#C69A45]/50 opacity-100 scale-105'
                          : 'border-[#C69A45]/30 opacity-55 hover:opacity-90'
                      }`}
                    >
                      <img
                        src={item.image}
                        alt=""
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
