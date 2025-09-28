import { useState, useEffect, useRef, useCallback } from "react";
import { Story } from "@/types/story";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface StoryViewerProps {
  stories: Story[];
  initialIndex: number;
  onClose: () => void;
}

const StoryViewer = ({ stories, initialIndex, onClose }: StoryViewerProps) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  const currentStory = stories[currentIndex];

  const startProgress = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setProgress(0);
    
    const duration = currentStory.duration;
    const incrementTime = 50; // Update every 50ms for smooth animation
    const incrementValue = (incrementTime / duration) * 100;

    intervalRef.current = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          goToNext();
          return 0;
        }
        return prev + incrementValue;
      });
    }, incrementTime);
  }, [currentStory.duration]);

  const goToNext = useCallback(() => {
    if (currentIndex < stories.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setIsLoading(true);
    } else {
      onClose();
    }
  }, [currentIndex, stories.length, onClose]);

  const goToPrevious = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
      setIsLoading(true);
    }
  }, [currentIndex]);

  const handleImageLoad = () => {
    setIsLoading(false);
  };

  const handleTouchStart = () => {
    setIsPaused(true);
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  const handleTouchEnd = () => {
    setIsPaused(false);
    if (!isLoading) startProgress();
  };

  // Start progress when image loads and story changes
  useEffect(() => {
    if (!isLoading && !isPaused) {
      startProgress();
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isLoading, isPaused, startProgress]);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goToPrevious();
      if (e.key === "ArrowRight") goToNext();
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [goToNext, goToPrevious, onClose]);

  return (
    <div className="fixed inset-0 z-50 bg-background">
      {/* Progress bars */}
      <div className="absolute top-0 left-0 right-0 z-30 flex gap-1 p-2">
        {stories.map((_, index) => (
          <div key={index} className="story-progress flex-1">
            <div
              className="story-progress-fill"
              style={{
                width: index < currentIndex ? "100%" : 
                       index === currentIndex ? `${progress}%` : "0%"
              }}
            />
          </div>
        ))}
      </div>

      {/* Header */}
      <div className="absolute top-4 left-0 right-0 z-30 flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary to-accent" />
          <span className="text-white font-medium" style={{ textShadow: "var(--story-text-shadow)" }}>
            {currentStory.title}
          </span>
        </div>
        <button
          onClick={onClose}
          className="w-8 h-8 flex items-center justify-center text-white/80 hover:text-white transition-colors"
        >
          <X size={20} />
        </button>
      </div>

      {/* Story content */}
      <div className="relative w-full h-full flex items-center justify-center">
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-muted animate-pulse">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        )}
        
        <img
          ref={imageRef}
          src={currentStory.imageUrl}
          alt={currentStory.title}
          onLoad={handleImageLoad}
          className={`w-full h-full object-cover transition-opacity duration-300 ${
            isLoading ? "opacity-0" : "opacity-100"
          }`}
        />

        {/* Overlay gradient */}
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{ background: "var(--gradient-overlay)" }}
        />
      </div>

      {/* Tap zones */}
      <div
        className="story-tap-zone left"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onClick={goToPrevious}
      >
        <div className="w-full h-full flex items-center justify-start pl-4 opacity-0 hover:opacity-100 transition-opacity">
          {currentIndex > 0 && <ChevronLeft size={32} className="text-white/50" />}
        </div>
      </div>
      
      <div
        className="story-tap-zone right"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onClick={goToNext}
      >
        <div className="w-full h-full flex items-center justify-end pr-4 opacity-0 hover:opacity-100 transition-opacity">
          <ChevronRight size={32} className="text-white/50" />
        </div>
      </div>
    </div>
  );
};

export default StoryViewer;