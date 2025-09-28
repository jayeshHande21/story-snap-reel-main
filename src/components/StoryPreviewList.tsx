import { Story } from "@/types/story";

interface StoryPreviewListProps {
  stories: Story[];
  onStorySelect: (index: number) => void;
  isLoading: boolean;
}

const StoryPreviewList = ({ stories, onStorySelect, isLoading }: StoryPreviewListProps) => {
  if (isLoading) {
    return (
      <div className="flex gap-4 p-4 overflow-x-auto scrollbar-hide">
        {[...Array(5)].map((_, index) => (
          <div key={index} className="flex-shrink-0">
            <div className="story-ring w-16 h-16">
              <div className="story-skeleton w-full h-full rounded-full" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex gap-4 p-4 overflow-x-auto scrollbar-hide">
      {stories.map((story, index) => (
        <button
          key={story.id}
          onClick={() => onStorySelect(index)}
          className="flex-shrink-0 focus:outline-none focus:ring-2 focus:ring-primary rounded-full transition-transform duration-200 hover:scale-105 active:scale-95"
        >
          <div className="story-ring w-16 h-16 animate-pulse-ring">
            <img
              src={story.imageUrl}
              alt={story.title}
              className="w-full h-full rounded-full object-cover border-2 border-background"
              loading="lazy"
            />
          </div>
        </button>
      ))}
    </div>
  );
};

export default StoryPreviewList;