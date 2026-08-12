"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  RotateCcw,
  Play,
  Pause,
  Video,
  Eye,
  Maximize2,
  Minimize2,
  Sparkles,
  Info,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Showcase360Props {
  totalFrames?: number;
  folderPath?: string;
  filePrefix?: string;
  fileExtension?: string;
  videoUrl?: string;
  title?: string;
  subtitle?: string;
}

export function Showcase360({
  totalFrames = 36,
  folderPath = "/showcase/360/demo-project",
  filePrefix = "frame_",
  fileExtension = ".svg",
  videoUrl = "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&mute=1&loop=1",
  title = "360° Architectural Glass Viewer",
  subtitle = "Drag or swipe horizontally to inspect light refraction, bevels & structural grid geometry",
}: Showcase360Props) {
  const [viewMode, setViewMode] = useState<"360" | "video">("360");
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loadedCount, setLoadedCount] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [currentFrame, setCurrentFrame] = useState<number>(0);
  const [isAutoSpinning, setIsAutoSpinning] = useState<boolean>(true);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const startXRef = useRef<number>(0);
  const startYRef = useRef<number>(0);
  const startFrameRef = useRef<number>(0);
  const isHorizontalScrollLockedRef = useRef<boolean | null>(null);
  const autoSpinTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Preload Images
  useEffect(() => {
    let isMounted = true;
    const loadedImages: HTMLImageElement[] = [];
    let count = 0;

    for (let i = 0; i < totalFrames; i++) {
      const img = new Image();
      img.src = `${folderPath}/${filePrefix}${i}${fileExtension}`;
      img.onload = () => {
        if (!isMounted) return;
        count++;
        setLoadedCount(count);
        if (count === totalFrames) {
          setIsLoading(false);
        }
      };
      img.onerror = () => {
        if (!isMounted) return;
        count++;
        setLoadedCount(count);
        if (count === totalFrames) {
          setIsLoading(false);
        }
      };
      loadedImages.push(img);
    }
    setImages(loadedImages);

    return () => {
      isMounted = false;
    };
  }, [totalFrames, folderPath, filePrefix, fileExtension]);

  // Canvas Render Loop
  const renderFrame = useCallback(
    (index: number) => {
      const canvas = canvasRef.current;
      if (!canvas || !images[index] || isLoading) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const img = images[index];
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    },
    [images, isLoading]
  );

  useEffect(() => {
    renderFrame(currentFrame);
  }, [currentFrame, renderFrame]);

  // Autospin Loop when visible and enabled
  useEffect(() => {
    if (viewMode !== "360" || !isAutoSpinning || isLoading) return;

    const interval = setInterval(() => {
      setCurrentFrame((prev) => (prev + 1) % totalFrames);
    }, 120);

    return () => clearInterval(interval);
  }, [viewMode, isAutoSpinning, isLoading, totalFrames]);

  // Handle Drag Pointer Events with Hysteresis
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (viewMode !== "360") return;
    setIsDragging(true);
    setIsAutoSpinning(false);
    startXRef.current = e.clientX;
    startYRef.current = e.clientY;
    startFrameRef.current = currentFrame;
    isHorizontalScrollLockedRef.current = null;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || viewMode !== "360") return;

    const deltaX = e.clientX - startXRef.current;
    const deltaY = e.clientY - startYRef.current;

    // Hysteresis Check for touch scrolling on mobile
    if (isHorizontalScrollLockedRef.current === null) {
      if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 5) {
        isHorizontalScrollLockedRef.current = true;
      } else if (Math.abs(deltaY) > Math.abs(deltaX) && Math.abs(deltaY) > 5) {
        isHorizontalScrollLockedRef.current = false;
      }
    }

    if (isHorizontalScrollLockedRef.current === false) {
      // User is scrolling vertically, release drag lock
      setIsDragging(false);
      return;
    }

    // Map X drag distance to frame shift
    const sensitivity = 8; // pixels per frame shift
    const frameOffset = Math.floor(deltaX / sensitivity);
    let newFrame = (startFrameRef.current - frameOffset) % totalFrames;
    if (newFrame < 0) newFrame += totalFrames;

    setCurrentFrame(newFrame);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    isHorizontalScrollLockedRef.current = null;
  };

  // Keyboard navigation (Left/Right arrows)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (viewMode !== "360") return;
      if (e.key === "ArrowLeft") {
        setIsAutoSpinning(false);
        setCurrentFrame((prev) => (prev - 1 + totalFrames) % totalFrames);
      } else if (e.key === "ArrowRight") {
        setIsAutoSpinning(false);
        setCurrentFrame((prev) => (prev + 1) % totalFrames);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [viewMode, totalFrames]);

  // Fullscreen toggle
  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().then(() => setIsFullscreen(true));
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false));
    }
  };

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative rounded-2xl overflow-hidden glass-card-dark border border-brand-champagne/30 shadow-2xl transition-all duration-300",
        isFullscreen ? "p-4 bg-brand-slate" : "p-4 sm:p-6"
      )}
    >
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 mb-4 border-b border-white/10 gap-3">
        <div>
          <div className="flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-brand-champagne animate-pulse-slow" />
            <h3 className="font-serif text-lg sm:text-xl font-bold text-brand-sand">
              {title}
            </h3>
          </div>
          <p className="text-xs text-brand-sand/70 mt-1 max-w-xl">
            {subtitle}
          </p>
        </div>

        {/* View Mode Toggle Switch */}
        <div className="inline-flex p-1 rounded-lg bg-black/40 border border-white/10 shrink-0">
          <button
            onClick={() => setViewMode("360")}
            className={cn(
              "flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition",
              viewMode === "360"
                ? "bg-brand-champagne text-brand-slate shadow"
                : "text-brand-sand/70 hover:text-brand-sand"
            )}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>360° Drag Spin</span>
          </button>
          <button
            onClick={() => setViewMode("video")}
            className={cn(
              "flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition",
              viewMode === "video"
                ? "bg-brand-champagne text-brand-slate shadow"
                : "text-brand-sand/70 hover:text-brand-sand"
            )}
          >
            <Video className="w-3.5 h-3.5" />
            <span>HD Video Tour</span>
          </button>
        </div>
      </div>

      {/* Main Canvas / Video Container */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className={cn(
          "relative aspect-[4/3] sm:aspect-[16/9] w-full rounded-xl overflow-hidden bg-black/60 border border-white/10 flex items-center justify-center select-none cursor-grab active:cursor-grabbing touch-pan-y"
        )}
      >
        {/* Loading Overlay */}
        {isLoading && viewMode === "360" && (
          <div className="absolute inset-0 z-20 bg-brand-slate/90 backdrop-blur-md flex flex-col items-center justify-center p-6 space-y-4">
            <div className="w-12 h-12 rounded-full border-2 border-brand-champagne border-t-transparent animate-spin" />
            <p className="text-sm font-medium text-brand-sand">
              Loading High-Resolution Glass Frames ({Math.round((loadedCount / totalFrames) * 100)}%)
            </p>
            <div className="w-48 h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-brand-champagne transition-all duration-200"
                style={{ width: `${(loadedCount / totalFrames) * 100}%` }}
              />
            </div>
          </div>
        )}

        {/* 360 Canvas View */}
        {viewMode === "360" && (
          <>
            <canvas
              ref={canvasRef}
              width={800}
              height={600}
              className="w-full h-full object-contain pointer-events-none"
            />

            {/* Interaction Cue Overlay */}
            {!isDragging && isAutoSpinning && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute bottom-4 left-4 z-10 pointer-events-none px-3 py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-[11px] font-medium text-brand-sand flex items-center space-x-2"
              >
                <Eye className="w-3.5 h-3.5 text-brand-champagne animate-pulse" />
                <span>Drag to Rotate 360° • Touch-Safe</span>
              </motion.div>
            )}

            {/* Step Controls */}
            <div className="absolute inset-y-0 left-2 flex items-center">
              <button
                onClick={() => {
                  setIsAutoSpinning(false);
                  setCurrentFrame((prev) => (prev - 1 + totalFrames) % totalFrames);
                }}
                className="p-2 rounded-full bg-black/60 hover:bg-black/90 text-brand-sand border border-white/20 backdrop-blur-sm transition"
                aria-label="Previous frame"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            </div>
            <div className="absolute inset-y-0 right-2 flex items-center">
              <button
                onClick={() => {
                  setIsAutoSpinning(false);
                  setCurrentFrame((prev) => (prev + 1) % totalFrames);
                }}
                className="p-2 rounded-full bg-black/60 hover:bg-black/90 text-brand-sand border border-white/20 backdrop-blur-sm transition"
                aria-label="Next frame"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </>
        )}

        {/* Video Tour Mode */}
        {viewMode === "video" && (
          <iframe
            src={videoUrl}
            title="Architectural Glass Video Tour"
            className="w-full h-full rounded-xl"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        )}
      </div>

      {/* Footer Controls & Scrubber */}
      {viewMode === "360" && (
        <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-brand-sand/80">
          <div className="flex items-center space-x-3 w-full sm:w-auto">
            <button
              onClick={() => setIsAutoSpinning(!isAutoSpinning)}
              className="px-3 py-1.5 rounded bg-white/10 hover:bg-white/20 border border-white/10 text-brand-sand font-medium flex items-center space-x-1.5 transition"
            >
              {isAutoSpinning ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-brand-champagne" />
                  <span>Pause Auto Spin</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-brand-champagne" />
                  <span>Auto Spin</span>
                </>
              )}
            </button>

            <button
              onClick={() => {
                setCurrentFrame(0);
                setIsAutoSpinning(false);
              }}
              className="px-3 py-1.5 rounded bg-white/5 hover:bg-white/10 border border-white/10 text-brand-sand/80 font-medium flex items-center space-x-1.5 transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset 0°</span>
            </button>
          </div>

          {/* Scrubber Range Input */}
          <div className="flex items-center space-x-3 w-full sm:w-1/2">
            <span className="font-mono text-[11px] text-brand-champagne shrink-0">
              {Math.round((currentFrame / totalFrames) * 360)}°
            </span>
            <input
              type="range"
              min="0"
              max={totalFrames - 1}
              value={currentFrame}
              onChange={(e) => {
                setIsAutoSpinning(false);
                setCurrentFrame(parseInt(e.target.value, 10));
              }}
              className="w-full h-1.5 bg-white/20 rounded-lg appearance-none cursor-pointer accent-brand-champagne"
            />
            <button
              onClick={toggleFullscreen}
              className="p-1.5 rounded hover:bg-white/10 text-brand-sand transition shrink-0"
              title="Toggle Fullscreen"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>
        </div>
      )}

      {/* Noscript static fallback */}
      <noscript>
        <div className="p-4 bg-brand-slate text-brand-sand text-center text-xs">
          Interactive 360° spin requires JavaScript. Static frame preview loaded.
        </div>
      </noscript>
    </div>
  );
}
