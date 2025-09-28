import { useState } from "react";
import StoryPreviewList from "@/components/StoryPreviewList";
import StoryViewer from "@/components/StoryViewer";
import { useStories } from "@/hooks/useStories";

const Index = () => {
  const { stories, isLoading, error } = useStories();
  const [selectedStoryIndex, setSelectedStoryIndex] = useState<number | null>(null);

  const handleStorySelect = (index: number) => {
    setSelectedStoryIndex(index);
  };

  const handleCloseViewer = () => {
    setSelectedStoryIndex(null);
  };

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center p-4">
          <h1 className="mb-4 text-2xl font-bold text-destructive">Error Loading Stories</h1>
          <p className="text-muted-foreground">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card">
        <div className="flex items-center justify-between p-4">
          <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Stories
          </h1>
          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center">
            <span className="text-sm font-bold text-primary-foreground">S</span>
          </div>
        </div>
      </div>

      {/* Stories Preview List */}
      <div className="border-b border-border bg-card">
        <StoryPreviewList
          stories={stories}
          onStorySelect={handleStorySelect}
          isLoading={isLoading}
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 p-4">
        <div className="max-w-md mx-auto text-center">
          <div className="mb-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center">
              <span className="text-2xl">📱</span>
            </div>
            <h2 className="text-2xl font-bold mb-2">Instagram Stories</h2>
            <p className="text-muted-foreground">
              Tap any story above to view it in full screen. Stories auto-advance every 5 seconds.
            </p>
          </div>

          <div className="space-y-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-primary rounded-full"></span>
              <span>Horizontal scrollable preview list</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-accent rounded-full"></span>
              <span>Full-screen story viewer</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-primary rounded-full"></span>
              <span>Tap navigation & auto-advance</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-accent rounded-full"></span>
              <span>Mobile-optimized design</span>
            </div>
          </div>
        </div>
      </div>

      {/* Story Viewer */}
      {selectedStoryIndex !== null && (
        <StoryViewer
          stories={stories}
          initialIndex={selectedStoryIndex}
          onClose={handleCloseViewer}
        />
      )}
    </div>
  );
};

export default Index;
