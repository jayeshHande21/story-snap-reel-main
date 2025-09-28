import { useState, useEffect } from "react";
import { Story } from "@/types/story";
import story1 from "@/assets/story1.jpg";
import story2 from "@/assets/story2.jpg";
import story3 from "@/assets/story3.jpg";
import story4 from "@/assets/story4.jpg";
import story5 from "@/assets/story5.jpg";

const storiesData: Story[] = [
  {
    id: 1,
    imageUrl: story1,
    title: "City Sunset",
    duration: 5000
  },
  {
    id: 2,
    imageUrl: story2,
    title: "Coffee Time",
    duration: 5000
  },
  {
    id: 3,
    imageUrl: story3,
    title: "Beach Paradise",
    duration: 5000
  },
  {
    id: 4,
    imageUrl: story4,
    title: "Street Art",
    duration: 5000
  },
  {
    id: 5,
    imageUrl: story5,
    title: "Mountain Views",
    duration: 5000
  }
];

export const useStories = () => {
  const [stories, setStories] = useState<Story[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Simulate loading for demo purposes
    const loadStories = async () => {
      try {
        setIsLoading(true);
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        setStories(storiesData);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setIsLoading(false);
      }
    };

    loadStories();
  }, []);

  return { stories, isLoading, error };
};